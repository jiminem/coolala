Add-Type -AssemblyName System.Drawing
$brandRoot = Join-Path (Get-Location) 'assets/brand'
New-Item -ItemType Directory -Force -Path $brandRoot, 'public' | Out-Null

function Draw-CoolalaMark($graphics, $left, $top, $scale) {
  $state = $graphics.Save()
  $graphics.TranslateTransform([single]$left, [single]$top)
  $graphics.ScaleTransform([single]$scale, [single]$scale)
  $brush = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::White)
  $path = [System.Drawing.Drawing2D.GraphicsPath]::new()
  $path.AddPolygon([System.Drawing.PointF[]]@([System.Drawing.PointF]::new(0,0), [System.Drawing.PointF]::new(102,0), [System.Drawing.PointF]::new(183,121), [System.Drawing.PointF]::new(132,197)))
  $graphics.FillPath($brush, $path)
  $path.Reset()
  $path.AddLine(296,0,398,0)
  $path.AddLine(398,0,348,73)
  $path.AddBezier(348,73,303,81,262,94,219,111)
  $path.CloseFigure()
  $graphics.FillPath($brush, $path)
  $path.Reset()
  $path.AddBezier(216,116,256,100,300,91,344,82)
  $path.AddLine(344,82,226,256)
  $path.AddLine(226,256,167,256)
  $path.AddLine(167,256,147,224)
  $path.CloseFigure()
  $graphics.FillPath($brush, $path)
  $path.Dispose()
  $brush.Dispose()
  $graphics.Restore($state)
}
function Draw-CoolalaWordmark($graphics, $left, $top, $size, $centered = $false) {
  $font = [System.Drawing.Font]::new('Arial', [single]$size, ([System.Drawing.FontStyle]::Bold -bor [System.Drawing.FontStyle]::Italic), [System.Drawing.GraphicsUnit]::Pixel)
  $format = [System.Drawing.StringFormat]::GenericTypographic
  $white = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::White)
  $red = [System.Drawing.SolidBrush]::new([System.Drawing.ColorTranslator]::FromHtml('#ED182D'))
  $first = $graphics.MeasureString('Cool', $font, 2000, $format).Width
  $second = $graphics.MeasureString('ala', $font, 2000, $format).Width
  if ($centered) { $left = $left - ($first + $second) / 2 }
  $graphics.DrawString('Cool', $font, $white, [single]$left, [single]$top, $format)
  $graphics.DrawString('ala', $font, $red, [single]($left + $first), [single]$top, $format)
  $tmFont = [System.Drawing.Font]::new('Arial', [single]($size * 0.23), [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
  $graphics.DrawString('TM', $tmFont, $white, [single]($left + $first + $second + 6), [single]($top + $size * 0.12), $format)
  $tmFont.Dispose(); $font.Dispose(); $white.Dispose(); $red.Dispose()
}
function Write-BrandPng($path, $width, $height, $transparent, [scriptblock]$draw) {
  $pixelFormat = if ($transparent) { [System.Drawing.Imaging.PixelFormat]::Format32bppArgb } else { [System.Drawing.Imaging.PixelFormat]::Format24bppRgb }
  $bitmap = [System.Drawing.Bitmap]::new($width, $height, $pixelFormat)
  $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
  $graphics.Clear($(if ($transparent) { [System.Drawing.Color]::Transparent } else { [System.Drawing.ColorTranslator]::FromHtml('#0B0B0D') }))
  & $draw $graphics
  $bitmap.Save((Join-Path (Get-Location) $path), [System.Drawing.Imaging.ImageFormat]::Png)
  $graphics.Dispose(); $bitmap.Dispose()
}
Write-BrandPng 'assets/brand/icon.png' 1024 1024 $false { param($g) Draw-CoolalaMark $g 205 314 1.54 }
Write-BrandPng 'assets/brand/mark-transparent.png' 1024 1024 $true { param($g) Draw-CoolalaMark $g 205 314 1.54 }
Write-BrandPng 'assets/brand/wordmark.png' 1200 270 $false { param($g) Draw-CoolalaMark $g 44 58 0.60; Draw-CoolalaWordmark $g 330 47 155 }
Write-BrandPng 'assets/brand/badge.png' 1024 1024 $false { param($g) Draw-CoolalaMark $g 293 205 1.1; Draw-CoolalaWordmark $g 495 565 154 $true }
Write-BrandPng 'assets/brand/favicon.png' 64 64 $false { param($g) Draw-CoolalaMark $g 11.7 18 0.102 }
Write-BrandPng 'public/apple-touch-icon.png' 180 180 $false { param($g) Draw-CoolalaMark $g 34 54 0.28 }
Write-BrandPng 'public/coolala-icon-192.png' 192 192 $false { param($g) Draw-CoolalaMark $g 37 58 0.30 }
Write-BrandPng 'public/coolala-icon-512.png' 512 512 $false { param($g) Draw-CoolalaMark $g 102 157 0.77 }
Copy-Item -LiteralPath 'assets/brand/mark-transparent.png' -Destination 'assets/expo.icon/Assets/coolala-mark.png' -Force
