# Sport Car — Como chegar

Composition `SportCarComoChegar` (1080×1920, 60 FPS, 4781 frames / 79,68 s = 4649 da pré-edição + 132 da logo).
Render: `npm run render:sportcar` → `out/SportCar_ComoChegar_Final.mp4`. Validação: `scripts/verify-sportcar.py`.

## Fonte e arquivos derivados

`video/PreEdicao.mov` é HEVC 10-bit HDR (HLG), com trechos de 60 e de 30 fps; nunca é modificado e não é versionado.
Os derivados ficam em `video/sportcar-work/` (gitignored). Para recriá-los, com o FFmpeg do Remotion:

```
ffmpeg -i video/PreEdicao.mov -an -vf "zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p" -fps_mode cfr -r 60 -c:v libx264 -preset veryfast -crf 11 -g 15 -bf 0 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv video/sportcar-work/source-sdr.mp4
ffmpeg -i video/PreEdicao.mov -vn -ar 48000 -ac 2 .cache/sc/voice48k.wav
PYTHONPATH=.cache/python-v3 python scripts/mix-sportcar.py   # master.wav
```

## Decisões

- **Tempo:** um único vídeo contínuo; os efeitos agem sobre os frames existentes. Cortes reais: 463, 3996 e 4130. As demais emendas são rampas de velocidade da mesma tomada.
- **Legendas:** `src/sportcar/timeline.ts`. Whisper medium por janela de fala, com o início de cada palavra corrigido em espectrograma.
- **Dourado:** amostrado da logo (`#FEED82` / `#F0BE43` / `#D89E2B`).
- **Áudio:** narração com ganho fixo de +12 dB e limitador em −1,5 dBFS (até 3,9 dB nos picos); efeitos sintetizados. Sem trilha musical.
