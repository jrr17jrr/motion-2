# Açaizinho — Reels

Composition `AcaizinhoReels` (1080×1920, 60 FPS, 5451 frames / 90,85 s = 5319 da pré-edição + 132 da logo).
Render: `npm run render:acaizinho` → `out/acaizinho-reels-final.mp4`. Validação: `scripts/verify-acaizinho.py`.
Fonte: `video/Preedicaoacai.mov` (HEVC HDR/HLG, 30/60 fps mistos; nunca modificada, não versionada).

- **Separado das outras marcas:** `src/acaizinho/timeline.ts`, `src/compositions/Acaizinho.tsx`, `scripts/mix-acaizinho.py`. Nada compartilhado foi alterado.
- **Roxo:** `#B70A75`, mediana do açaí em `logo/logoacai.png`. Destaques = texto branco sobre etiqueta roxa (roxo puro em letra não tem contraste sobre as camisas pretas e o gramado).
- **Logo:** `scripts/cut-acaizinho-logo.py` gera a cópia transparente em `video/assets/brand/acaizinho-logo.png`.
- **Cópia SDR:** mesmo filtro de `edicao-sportcar-como-chegar.md`, em `video/acaizinho-work/`, CRF 15. Manter o arquivo leve: o Remotion o baixa inteiro a cada still.
- **Cortes:** 646, 1592, 1809, 1816, 2181, 2732, 3153 e 4413. Os 7 frames entre 1809 e 1815 são uma sobra da pré-edição, mantida e coberta por uma única transição.
- **Áudio:** ganho por cena (os entrevistados estão a distâncias diferentes do celular) e limitador em −1,5 dBFS; cerca de −16,6 LUFS.
- **Sem legenda, por não ser inteligível:** 17–27 s, 36–49 s, 57–59 s e a palavra solta em 71 s.
