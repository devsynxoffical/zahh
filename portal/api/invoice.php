<?php
// Public, read-only invoice view opened from WhatsApp/email links: invoice.php?t=<token>
declare(strict_types=1);
require __DIR__ . '/lib/core.php';
require __DIR__ . '/lib/ledger.php';
require __DIR__ . '/lib/migrate.php';
try { run_migrations(); } catch (Throwable $e) { /* shown as "not found" below */ }
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');
header('Referrer-Policy: no-referrer');

$h = fn($v) => htmlspecialchars((string)$v, ENT_QUOTES, 'UTF-8');
$t = (string)($_GET['t'] ?? '');
try {
    $inv = preg_match('/^[a-f0-9]{32}$/', $t) ? one('SELECT * FROM invoices WHERE public_token = ?', [$t]) : null;
} catch (Throwable $e) { $inv = null; }
if (!$inv) { http_response_code(404); echo '<!doctype html><meta charset="utf-8"><p style="font-family:sans-serif;padding:24px">Invoice not found.</p>'; exit; }

$sale = one('SELECT * FROM sales WHERE id = ?', [$inv['sale_id']]);
$items = all('SELECT * FROM sale_items WHERE sale_id = ? ORDER BY id', [$sale['id']]);
$cust = $sale['customer_id'] ? one('SELECT c.*, a.name area_name FROM customers c LEFT JOIN areas a ON a.id = c.area_id WHERE c.id = ?', [$sale['customer_id']]) : null;
$custBal = $cust ? customer_balance((int)$cust['id']) : 0.0;
$biz = [
    'name' => setting('business_name', 'ZAHH'), 'tagline' => setting('business_tagline', ''), 'phone' => setting('business_phone', ''),
    'email' => setting('business_email', ''), 'address' => setting('business_address', ''), 'logo' => setting('logo', ''), 'footer' => setting('invoice_footer', ''),
];
$m = fn($v) => 'Rs. ' . number_format((float)$v, (fmod((float)$v, 1.0) == 0.0) ? 0 : 2);
$fmtPhone = function (?string $p): string {
    if (!$p) return '';
    $d = preg_replace('/^\+92/', '0', $p);
    return strlen($d) === 11 ? substr($d, 0, 4) . ' ' . substr($d, 4) : $d;
};
$status = $inv['status'];
$badge = ['paid' => '#16a34a', 'partial' => '#d97706', 'unpaid' => '#dc2626', 'cancelled' => '#64748b'][$status] ?? '#64748b';
?><!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Invoice <?= $h($inv['invoice_no']) ?> · <?= $h($biz['name']) ?></title>
<style>
body{margin:0;background:#eef3f9;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#14213d}
.wrap{max-width:760px;margin:16px auto;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 8px 30px rgba(11,42,91,.08)}
.head{background:#152759;color:#fff;padding:22px 24px;display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}
.head img{height:64px;width:auto}.biz h1{margin:6px 0 2px;font-size:22px}.biz p{margin:2px 0;opacity:.85;font-size:13px}
.meta{text-align:right}.meta h2{margin:0;font-size:24px;letter-spacing:.06em}.meta p{margin:3px 0;font-size:13px;opacity:.9}
.badge{display:inline-block;padding:4px 12px;border-radius:99px;background:<?= $badge ?>;color:#fff;font-weight:700;font-size:12px;text-transform:uppercase;margin-top:6px}
.body{padding:22px 24px}.to{font-size:14px;line-height:1.5;margin-bottom:16px}.to b{font-size:16px}
table{width:100%;border-collapse:collapse;font-size:14px}th{background:#f1f5fb;text-align:left;padding:10px;color:#152759}td{padding:10px;border-bottom:1px solid #e5ebf3}
.r{text-align:right}.sum{margin-left:auto;max-width:340px;margin-top:16px}.sum div{display:flex;justify-content:space-between;padding:6px 0;font-size:14px}
.sum .tot{font-weight:800;font-size:17px;border-top:2px solid #152759;padding-top:10px;margin-top:4px}.foot{padding:16px 24px 24px;color:#5b6b82;font-size:13px;text-align:center}
.print{display:block;margin:0 auto 24px;background:#152759;color:#fff;border:0;border-radius:12px;padding:12px 22px;font-weight:700;font-size:15px}
@media print{body{background:#fff}.wrap{box-shadow:none;margin:0}.print{display:none}}
@media(max-width:560px){.meta{text-align:left}.head,.body{padding:18px}}
</style></head><body>
<div class="wrap">
  <div class="head">
    <div class="biz">
      <img src="<?= $h($biz['logo'] ?: '../logo.png') ?>" alt="">
      <h1><?= $h($biz['name']) ?></h1>
      <?php if ($biz['tagline']): ?><p><?= $h($biz['tagline']) ?></p><?php endif; ?>
      <p><?= $h($biz['address']) ?></p>
      <p><?= $h($fmtPhone($biz['phone'])) ?><?= $biz['email'] ? ' · ' . $h($biz['email']) : '' ?></p>
    </div>
    <div class="meta">
      <h2>INVOICE</h2>
      <p><b><?= $h($inv['invoice_no']) ?></b></p>
      <p>Date: <?= $h(dmy($inv['invoice_date'])) ?></p>
      <span class="badge"><?= $h($status) ?></span>
    </div>
  </div>
  <div class="body">
    <div class="to">Bill to:<br>
      <?php if ($cust): ?><b><?= $h($cust['name']) ?></b> (<?= $h($cust['code']) ?>)<br><?= $h($fmtPhone($cust['mobile'])) ?><br><?= nl2br($h($cust['address'])) ?><?= $cust['area_name'] ? ', ' . $h($cust['area_name']) : '' ?>
      <?php else: ?><b><?= $h($sale['walk_in_name'] ?: 'Walk-in customer') ?></b><br><?= $h($fmtPhone($sale['walk_in_phone'])) ?><?php endif; ?>
    </div>
    <table><thead><tr><th>Product</th><th class="r">Qty</th><th class="r">Unit Price</th><th class="r">Amount</th></tr></thead><tbody>
    <?php foreach ($items as $it): $u = $it['unit'] ?? 'item'; $qn = (int)$it['qty']; ?><tr><td><?= $h($it['description']) ?></td><td class="r"><?= $qn ?> <?= $u === 'pet' ? ($qn === 1 ? 'pet' : 'pets') : ($u === 'bottle' ? ($qn === 1 ? 'bottle' : 'bottles') : '') ?><?php if ($u === 'pet'): ?><div style="font-size:12px;color:#5b6b82"><?= (int)$it['bottles'] ?> bottles</div><?php endif; ?></td><td class="r"><?= $m($it['unit_price']) ?><?php if ($u !== 'item'): ?><div style="font-size:12px;color:#5b6b82">per <?= $u ?></div><?php endif; ?></td><td class="r"><?= $m($it['line_total']) ?></td></tr><?php endforeach; ?>
    </tbody></table>
    <div class="sum">
      <div><span>Subtotal</span><span><?= $m($sale['subtotal']) ?></span></div>
      <?php if ((float)$sale['discount'] > 0): ?><div><span>Discount</span><span>- <?= $m($sale['discount']) ?></span></div><?php endif; ?>
      <?php if ((float)$sale['delivery_charges'] > 0): ?><div><span>Delivery charges</span><span><?= $m($sale['delivery_charges']) ?></span></div><?php endif; ?>
      <div class="tot"><span>Invoice Total</span><span><?= $m($inv['total']) ?></span></div>
      <?php if ($cust): ?><div><span>Previous balance</span><span><?= $m($inv['previous_balance']) ?></span></div><?php endif; ?>
      <div><span>Amount received</span><span><?= $m($inv['paid_amount']) ?></span></div>
      <div><span><b>Invoice balance</b></span><span><b><?= $m($inv['balance']) ?></b></span></div>
      <?php if ($cust): ?><div><span>Total account balance today</span><span><?= $m($custBal) ?></span></div><?php endif; ?>
    </div>
  </div>
  <div class="foot"><?= $h($biz['footer']) ?></div>
</div>
<button class="print" onclick="window.print()">Print / Save as PDF</button>
</body></html>
