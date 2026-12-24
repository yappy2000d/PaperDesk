{{- /* The source text of a page for language models, without its front matter. */ -}}
# {{ .Title }}
{{ with .Description }}
> {{ . | replaceRE `\s+` " " | strings.TrimSpace }}
{{ end }}
{{ .RawContent | strings.TrimSpace }}
