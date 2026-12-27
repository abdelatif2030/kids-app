# A small window over tools/promo_codes.mjs: make promo codes, stop a batch, see the batches (docs/PROMO_CODES.md).
#   powershell -ExecutionPolicy Bypass -File tools\promo_panel.ps1        (-SelfTest builds the window without showing it)
param([switch]$SelfTest)
Add-Type -AssemblyName System.Windows.Forms, System.Drawing
$root = Split-Path $PSScriptRoot -Parent
$tool = Join-Path $PSScriptRoot 'promo_codes.mjs'

$form = New-Object Windows.Forms.Form
$form.Text = 'رحلتي: أكواد العروض'
$form.RightToLeft = 'Yes'
$form.RightToLeftLayout = $true
$form.ClientSize = New-Object Drawing.Size(560, 470)
$form.Font = New-Object Drawing.Font('Segoe UI', 11)
$form.StartPosition = 'CenterScreen'

function Add-Field($text, $y, $control) {
    $l = New-Object Windows.Forms.Label
    $l.Text = $text; $l.Location = New-Object Drawing.Point(15, ($y + 4)); $l.Size = New-Object Drawing.Size(190, 28)
    $control.Location = New-Object Drawing.Point(215, $y); $control.Size = New-Object Drawing.Size(300, 28)
    $form.Controls.AddRange(@($l, $control))
}
$label = New-Object Windows.Forms.TextBox; $label.RightToLeft = 'No'
$count = New-Object Windows.Forms.NumericUpDown; $count.Minimum = 1; $count.Maximum = 5000; $count.Value = 20
$days = New-Object Windows.Forms.NumericUpDown; $days.Minimum = 1; $days.Maximum = 366; $days.Value = 30
$until = New-Object Windows.Forms.DateTimePicker; $until.Format = 'Custom'; $until.CustomFormat = 'yyyy-MM-dd'; $until.Value = (Get-Date).AddMonths(3)
Add-Field 'اسم العرض (بالإنجليزي)' 15 $label
Add-Field 'عدد الأكواد' 55 $count
Add-Field 'أيام مجانية' 95 $days
Add-Field 'الكود يتفعّل لحد يوم' 135 $until

$out = New-Object Windows.Forms.TextBox
$out.Multiline = $true; $out.ReadOnly = $true; $out.ScrollBars = 'Vertical'; $out.RightToLeft = 'No'
$out.Location = New-Object Drawing.Point(15, 270); $out.Size = New-Object Drawing.Size(530, 185)

function Invoke-Tool([string[]]$arguments) {
    if (-not (Get-Command node -ErrorAction SilentlyContinue)) { $out.Text = 'Node.js is not installed.'; return }
    $text = & node $tool @arguments 2>&1 | Out-String
    $out.Text = $text -replace "(?<!`r)`n", "`r`n"
}
function Test-Label {
    if ($label.Text -match '^[A-Za-z0-9][A-Za-z0-9_-]{0,40}$') { return $true }
    [Windows.Forms.MessageBox]::Show('اكتب اسم العرض بحروف إنجليزي وأرقام و - فقط', 'رحلتي') | Out-Null
    return $false
}
function Add-Button($text, $x, $y, $onClick) {
    $b = New-Object Windows.Forms.Button
    $b.Text = $text; $b.Location = New-Object Drawing.Point($x, $y); $b.Size = New-Object Drawing.Size(170, 40)
    $b.Add_Click($onClick); $form.Controls.Add($b)
}
Add-Button 'اعمل الأكواد' 15 180 { if (Test-Label) { Invoke-Tool @('generate', '--count', [int]$count.Value, '--days', [int]$days.Value, '--expires', $until.Value.ToString('yyyy-MM-dd'), '--label', $label.Text) } }
Add-Button 'كل العروض' 195 180 { Invoke-Tool @('list') }
Add-Button 'افتح ملفات الأكواد' 375 180 { $d = Join-Path $root 'tools\promo_out'; New-Item -ItemType Directory -Force $d | Out-Null; Invoke-Item $d }
Add-Button 'وقّف العرض ده' 15 225 { if ((Test-Label) -and [Windows.Forms.MessageBox]::Show("توقف عرض $($label.Text)؟", 'رحلتي', 'YesNo') -eq 'Yes') { Invoke-Tool @('revoke', '--label', $label.Text) } }
Add-Button 'رجّع العرض ده' 195 225 { if (Test-Label) { Invoke-Tool @('revoke', '--label', $label.Text, '--undo') } }
$form.Controls.Add($out)
$out.Text = "ملاحظة: أي كود جديد أو إيقاف بيشتغل بعد تحديث التطبيق.`r`nأكواد المتاجر (آبل وجوجل) بتتعمل من لوحة المتجر."

if ($SelfTest) { "controls: $($form.Controls.Count)"; Invoke-Tool @('list'); $out.Text; return }
[void]$form.ShowDialog()
