# V2.1 送审稿构建

`main.pdf` 为编译后的匿名送审稿。LaTeX 入口为 `main.tex`，参考文献位于 `ref/`，六张架构图的可编辑文件位于 `figures/src_drawio/`。

使用本机字体。将本机已有的 `simsun.ttc` 和 `simhei.ttf` 复制到此目录，并确认系统装有 Times New Roman。然后在此目录运行以下命令。

```sh
latexmk -xelatex -halt-on-error main.tex
```

有 TeX 缓存的环境也可使用 `tectonic -X compile main.tex`。改动清单中的外部证据路径对应本地科研档案。
