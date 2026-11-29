<?php
// Full SQL backup of every portal table (used by Settings → Backup and before upgrades).
declare(strict_types=1);

const BACKUP_TABLES = ['settings', 'counters', 'staff', 'users', 'areas', 'bottle_types', 'expense_categories', 'customers', 'orders', 'sales',
    'sale_items', 'invoices', 'payments', 'payment_allocations', 'vendors', 'purchases', 'vendor_payments', 'expenses', 'bottle_movements', 'audit_logs'];

function build_backup_sql(): string {
    $pdo = db();
    $out = "-- ZAHH Portal backup " . date('d-m-Y H:i') . " (Asia/Karachi)\nSET NAMES utf8mb4;\nSET FOREIGN_KEY_CHECKS=0;\n";
    foreach (BACKUP_TABLES as $t) {
        $out .= "DELETE FROM `$t`;\n";
        $rows = all("SELECT * FROM `$t`");
        foreach (array_chunk($rows, 200) as $chunk) {
            $cols = '`' . implode('`,`', array_keys($chunk[0])) . '`';
            $vals = [];
            foreach ($chunk as $r) {
                $vals[] = '(' . implode(',', array_map(fn($v) => $v === null ? 'NULL' : $pdo->quote((string)$v), array_values($r))) . ')';
            }
            $out .= "INSERT INTO `$t` ($cols) VALUES\n" . implode(",\n", $vals) . ";\n";
        }
    }
    return $out . "SET FOREIGN_KEY_CHECKS=1;\n";
}
