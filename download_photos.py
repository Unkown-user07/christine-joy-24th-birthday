import json, urllib.request, pathlib
items = [
('photo-01.jpg','https://lh3.googleusercontent.com/pw/AP1GczNk2zvWc4VGhz-FdWf50UP2h_04iZRFSuTzcoJ9_t3ZFKDUxObT939Deb8XDezNNjeqsp3Q0hLU0z5tB9v4fkyNZqQ4DTAun-hc06oxoX0J47kQzYw=w2048','Apr 10, 2025 · 8:02 PM'),
('photo-02.jpg','https://lh3.googleusercontent.com/pw/AP1GczNrx_Zb1e5uhSks-qmpjTZ8TJ_AZYLxT_hZMUp5PWAUIArTkH11jGEJLvMBjLSLw7kraTbqzypCxtyhTK0qO9my19Nba_Md2g5TLKzSQfqpqmoXCBY=w2048','Apr 10, 2025 · 8:02 PM'),
('photo-03.jpg','https://lh3.googleusercontent.com/pw/AP1GczPWg1pTKD16rFhUfTOnwdHBmXZEYbyYrthvvyXCcJo3O4y_0YD_8PVn0Qyaw02eHlnL_WZ0ez8mGMVBorwSdD6R66CcyJaSufgBBDkmOFIsppFf8fY=w2048','Apr 17, 2025 · 6:12 PM'),
('photo-04.jpg','https://lh3.googleusercontent.com/pw/AP1GczOABcUYzL4cl6DUDuABcChp-AIKOd_fts_KAhBrm_2-_3nrjKXD50jVdT4D2QtnSQGcMs_IhxfCvNmLt96Kp_a0T2-8k8dt45i98-7H7BMTo9FFxqE=w2048','Apr 17, 2025 · 6:12 PM'),
('photo-05.jpg','https://lh3.googleusercontent.com/pw/AP1GczNDbYnw4x7kyYG-K87nwY3pIR7jQgbCrzwkWCpgKRpopXFUO1FieMgOvlvN5w3gInsV1NXS3jK--WPnpHDyChbiMijp_ZkLf91TPsqplneGZNaTvs4=w2048','Apr 17, 2025 · 6:12 PM'),
('photo-06.jpg','https://lh3.googleusercontent.com/pw/AP1GczN7f90kURjC3JCVI2VsFQzTIYY2YJF4SxnY4UMbj5OTqEx6oDpClQgo40DuzWs4U4z49r_PUHNWD30Ok-zEyfHvVSR3itsI11s2N2o5_JVDVQR8mTM=w2048','Apr 17, 2025 · 6:12 PM'),
('photo-07.jpg','https://lh3.googleusercontent.com/pw/AP1GczMaKM_7fyTRA8qJy3j7k8s7fqgriWE6NKhK8FztPeS8KjjQTx-cQIpVnD5mzgSmpCRY4dxTerKNqplo8Tco0XR58GPDr4ib0AVLige8xEg-PpONMqA=w2048','Apr 17, 2025 · 6:12 PM'),
('photo-08.jpg','https://lh3.googleusercontent.com/pw/AP1GczOIN6MRJbk3BWVDJZ8h99KEqP7ts408Z74HIGed_JFcFLfHI7Xm4rr5_MosYhkJimt9cLtLTKMTMRWfLWAReVhvvGuNUWK3q14fYpl4g7kBycoRWok=w2048','Apr 17, 2025 · 6:13 PM'),
('photo-09.jpg','https://lh3.googleusercontent.com/pw/AP1GczOSRz_AMTQ4fF1ti6vyvgn77lwljKBaSDJudjuc4U52xl26TvaNOrcggAyTFwA8srBXNy3W9L3UmraMEXFrtIqDzJkZ-EWftCOpPVNrrbOtpIQcZYU=w2048','Apr 24, 2025 · 5:43 PM'),
('photo-10.jpg','https://lh3.googleusercontent.com/pw/AP1GczMCco8rWvGfOapZREqIlm6svICtPBQGvXbEWXTItdClxgFDFTOJXz8TGMGsr2j07IMm3NAHrISUtUa2uEplM9KGOkhNZ6rIaB5f_hAke2UbC5IsqmI=w2048','Apr 24, 2025 · 5:43 PM'),
('photo-11.jpg','https://lh3.googleusercontent.com/pw/AP1GczOgKecHmUUhsBiGH_xj8i0Xdzlfvkbq0QVznvNXbZJy4XkO6p6QSPoKqYHdbKf5jqjXdTF1vexVYPx9MEjfG3wJCz0X1KJOcXmA5i3CfAp7TbzQeCA=w2048','May 1, 2025 · 6:41 PM'),
('photo-12.jpg','https://lh3.googleusercontent.com/pw/AP1GczN85PFmjlq6F_mvZqBAjO3sIXpPD1532SmVivrX6XB7x5hAQZ5YWdBG_cWhAwnMJSWwLrFVAavj74cte1oYVPciBeeaWYnes2dH5oc7RcQeSwz6DMg=w2048','May 1, 2025 · 6:42 PM'),
('photo-13.jpg','https://lh3.googleusercontent.com/pw/AP1GczMEHSfaJbP8run4wPYLwr_Y0GItcI_PuJsDIdt01pkyVdjKGwtk75B3Eal8PWik3izsz3W8c45v-azSAp3PR4vrxArCs5kRyQDAw-pd_GyZrYZH6OA=w2048','May 1, 2025 · 6:42 PM'),
('photo-14.jpg','https://lh3.googleusercontent.com/pw/AP1GczNKKkZLE5nVrGrJVEB8Y-kKJUVn1a1pmB4yhxvOa-MV4XXN_s0zqYRfA3VNVy_Us3D6iYmyKMfiKWPWnCeZ9nIZ5bljZfqg2Z0rc4rU9t4E9iLq-Pc=w2048','Jun 8, 2025 · 8:43 PM'),
('photo-15.jpg','https://lh3.googleusercontent.com/pw/AP1GczODevckfpkfDqvab8FqUA9fIPZzr0E2eQPdQZLii9hjAcDc6VpfvTcJ5q8xQWjSMBH5t_yWxfv2u1SmDnb4-Pei7uX6FZv0QysAN8YdaLjOd7Kks_c=w2048','Jun 8, 2025 · 8:43 PM'),
('photo-16.jpg','https://lh3.googleusercontent.com/pw/AP1GczO0pgo5-1l1T0EGMY8PugQhGplO2jdxle-b30rp5blO728tgVwkr7bnhBxL5CXy-UOOo64LCHEoZur9ZeJClSELzMePlcadIt16SMiFD_IQLAZRm0w=w2048','Jun 8, 2025 · 8:43 PM'),
('photo-17.jpg','https://lh3.googleusercontent.com/pw/AP1GczOirg4q3DEiT6xO85n-EkensSE1AI5DaXAeeosIoiJPrGMDgWpoSoI99aThZ9E5ah0UszgdG45aDeVRuCj8tymSPJm6tpEbaqu2jnDY4a6ZhnFsTes=w2048','Jun 8, 2025 · 8:44 PM'),
('photo-18.jpg','https://lh3.googleusercontent.com/pw/AP1GczODOR5UCaLnJDAxvipi5Rwku2o1INvtdirrxPrl0ZXolK0xNdKSXQd6MgwD4Taj4ZH-xT-W3LQ5bWSvSjqP8muW942hx_KP6yzKiaaY9_nZ7O2I2mo=w2048','Jun 8, 2025 · 8:44 PM'),
('photo-19.jpg','https://lh3.googleusercontent.com/pw/AP1GczPse0JuZiGU32pa-jzp3N0doi8jKUVCWtQrdddO-zyTKTvqk892n0HlTET6XiuvbLgeTlnHs66hPF28EHWdxPJV6CDHvHcSPhoT4ZTxJe89Lnu5TF4=w2048','Jun 8, 2025 · 8:44 PM'),
('photo-20.jpg','https://lh3.googleusercontent.com/pw/AP1GczMPXt4e5y8fRVkDSbOvevVcaoIp-WhF1y7mAiUVo8_k9fRTfs82X5KUeH0mqAabpWqVq5sYbjOhiVhl-1PlUm4gsGOQB737ZotWE20u4unsQrJN6HE=w2048','Jun 8, 2025 · 8:45 PM'),
('photo-21.jpg','https://lh3.googleusercontent.com/pw/AP1GczMMr-use9GPsB5zS6ismC-tlcvDUMf-GjvapW5S1RNTyfiHQdw757KlzcbBtg4FGGdCwjx5yy0hpAFGYtA5S0yQf98DCEPU0IEnxqBTqUWIZZtQy78=w2048','Jun 8, 2025 · 8:45 PM'),
('photo-22.jpg','https://lh3.googleusercontent.com/pw/AP1GczODOP9HCUdOnpgNq5kSU5haAcTWhFXD35u1js1XSgI0XEcRH8iaGyW_HAw_9WuxMEETEVMI9-9hjwTUJgwAFMrLs3AkRM5Vz1BS-UivLCXtA8iMViU=w2048','Jun 8, 2025 · 8:45 PM'),
('photo-23.jpg','https://lh3.googleusercontent.com/pw/AP1GczMhwNgIq17AcT4D_bFCM7M0KAnr5OIjS64zygZ5a0eiiWObBwUCLWGpp5uq4H91vsozCi9Fs0FEbHrtZnEZMjnV45b7ehwdfvG7rQ7juzDSIeP2A94=w2048','Jun 8, 2025 · 8:45 PM'),
('photo-24.jpg','https://lh3.googleusercontent.com/pw/AP1GczMQLVXacyoJOjUtOo6vNa8pF6XdVwlWTx21Wvf4ncsOQ9zw78z6sG8Fy3iwI8bbT0Q_qbYSrLh_qBlNluDoZaUr8k3LlNQrpenJ6-OkYgGS0RWZhXA=w2048','Jun 8, 2025 · 8:45 PM'),
('photo-25.jpg','https://lh3.googleusercontent.com/pw/AP1GczMBP4yD8vKxOmjZvu2LoDDR0KNld2wZlcqTijycoStXxFur5cHBo2gJjzCFx2w_Tc8TflLfKSc8L7693ocw0OBQIMlJ9-Q6BQibbOqYl8eBsnj0N8o=w2048','Jun 8, 2025 · 8:45 PM'),
('photo-26.jpg','https://lh3.googleusercontent.com/pw/AP1GczMc736BVA3zZog-PAuCX8AINKhlqFzkw7XtBozHgbccXEsdx1mkzk7-vaq3ULdAg1eRzFlUWHJyU8wAL_ZldLjavxOuyLYz-ru5mcOcOl-Qt0wthH4=w2048','Jun 8, 2025 · 8:46 PM'),
('photo-27.jpg','https://lh3.googleusercontent.com/pw/AP1GczNyLv5yiBZRlXQVgGVJFKdxZZz8lBc9I11eU42_5TlPJJpspUGQ6G0qZrn12yJEGpTEqdRbSS7iPu8GdmLg2d5CQb4Qh_v6Ay-bgadyj8itp54oRCs=w2048','Jun 8, 2025 · 8:47 PM'),
('photo-28.jpg','https://lh3.googleusercontent.com/pw/AP1GczOslBDFsDgkm5FTWb-vIcmywb0q_0fdUpPKLVRBOslGJaaixJycjQCnV85HXsshKB21YFKB5hSfDk9vZ52gS7KJ5BAjR_KCi690P3H-JwFS16EJBSo=w2048','Jun 8, 2025 · 8:47 PM'),
('photo-29.jpg','https://lh3.googleusercontent.com/pw/AP1GczORzxY1YsOggQW4VusHOGNE-4eAGEgkimiOw6OBj0jlyhnPINh1kWuZl9UITdAwTXze1Rcu88ZYyzgkxyL3j1pUZUiMmfPhEL1QoI8b-wFZPTlkfOY=w2048','Jun 8, 2025 · 8:47 PM'),
('photo-30.jpg','https://lh3.googleusercontent.com/pw/AP1GczNKI--Fw5XKjuARzlNV3BG2CypZ308ZxaPQIGM2qGl7GRas0SX2cIVRhpzAaNAxiwt90tAyBtYYVIaH3GNLqhSQOoH8Lb-l7B7fZDxvEkPugxE4bzw=w2048','Jun 8, 2025 · 8:47 PM')]
root=pathlib.Path('media/photos'); manifest=[]
for name,url,label in items:
    try:
        req=urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'})
        data=urllib.request.urlopen(req,timeout=30).read(); (root/name).write_bytes(data)
        manifest.append({'src':'./'+name,'caption':label,'bytes':len(data)})
    except Exception as e: print('FAILED',name,e)
(root/'manifest.json').write_text(json.dumps(manifest,indent=2))
print(f'Saved {len(manifest)} photos, {sum(x["bytes"] for x in manifest):,} bytes')
