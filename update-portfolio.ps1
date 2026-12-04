$root = Split-Path -Parent $MyInvocation.MyCommand.Path

$folders = @(
  @{ id = "simulatoin"; title = "Симуляции (Houdini)"; subtitle = "Процедурные эффекты, физика и динамические симуляции" },
  @{ id = "3d_modeling"; title = "3D-моделирование"; subtitle = "Hard surface, архитектура, техника и продуктовые ассеты в Blender и Houdini" },
  @{ id = "3d_animation"; title = "3D-анимация"; subtitle = "Рекламные ролики, анимация механизмов, промышленные и шоу-шоты" },
  @{ id = "product_design"; title = "Продуктовый дизайн"; subtitle = "Визуализация товаров, упаковки, техники и рендеры для брендов" },
  @{ id = "logo_animation"; title = "Анимация логотипов"; subtitle = "Интро, аутро и динамические заставки для брендов и YouTube-каналов" },
  @{ id = "models_for_3d_pirnt"; title = "Модели под 3D-печать"; subtitle = "Точные технические макеты, узлы механизмов и сувенирная продукция" },
  @{ id = "2d_animation_infografic"; title = "2D-анимация и инфографика"; subtitle = "Моушн-дизайн, презентационные ролики, ТВ и event-графика" },
  @{ id = "AGR"; title = "AGR (Архитектурная графика)"; subtitle = "АГР-визуализация и архитектурные рендеры" },
  @{ id = "sfx"; title = "Саунд-дизайн и SFX"; subtitle = "Звуковое оформление роликов, саунд-эффекты и атмосфера" }
)

$result = @()
foreach ($f in $folders) {
  $dir = Join-Path $root $f.id
  $items = @()
  if (Test-Path $dir) {
    $files = Get-ChildItem -File -Path $dir | Sort-Object Name
    foreach ($file in $files) {
      $ext = $file.Extension.ToLower()
      $type = if ($ext -in @('.mp4', '.mov', '.webm')) { 'video' } else { 'image' }
      $items += @{
        name = [System.IO.Path]::GetFileNameWithoutExtension($file.Name)
        src = "./$($f.id)/$($file.Name)"
        type = $type
      }
    }
  }
  $result += @{
    id = $f.id
    title = $f.title
    subtitle = $f.subtitle
    items = $items
  }
}

$json = $result | ConvertTo-Json -Depth 4
"window.PORTFOLIO_FOLDERS = $json;" | Out-File -FilePath (Join-Path $root "portfolio-data.js") -Encoding utf8
Write-Host "portfolio-data.js updated!" -ForegroundColor Green

$ver = [int][double]::Parse((Get-Date -UFormat %s))
$indexPath = Join-Path $root "index.html"
$html = Get-Content -Path $indexPath -Raw -Encoding UTF8
$html = $html -replace 'portfolio-data\.js(\?v=\d+)?', "portfolio-data.js?v=$ver"
$html | Out-File -FilePath $indexPath -Encoding utf8 -NoNewline

Set-Location $root
git add .
git commit -m "Update portfolio"
git pull --rebase
git push
Write-Host "Done! Changes pushed to GitHub." -ForegroundColor Cyan
