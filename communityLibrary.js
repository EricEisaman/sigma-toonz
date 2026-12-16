// Community Library for Sigma Toonz

class CommunityLibrary {
  constructor() {
    // Initial community folders - hard coded for now
    this.communityFolders = [
      {
        id: '1yCLWJkPDi2gubow-V8mw9qVjEn8K0wse',
        name: 'SIGMA CHRISTMAS',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1UR6aPsu2CMneI0UGxfsn-pm9K5g5lVni',
        name: 'HUSS HUSS HUSS!!!',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1HVB7JtRUgOdGwvwv8SJzd-6RGT-p30OX',
        name: 'KIRBY, YOSHI, PIKACHU',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1q3TJEpR1nBvZSL5mklMa1vnrw8jorhGo',
        name: 'YOSHI LOVES DANCIN!!!',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1cG9RFlnZG9vkmeXlE9GLCmUvi5Ts9XQd',
        name: 'REDEMPTION FOR VERITY!!!',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1oGnBtJUKmR9glJ7HYApTtZ847TaNUPEk',
        name: 'CHARITY FOR VERITY!!!',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1izZ3niQFxdo9ySAtoqgoptZCoNGRNL1y',
        name: 'Chill Electronic Instrumentals',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1wV1hjse2GIHI-OgJtdcOEw5--AVIBUiJ',
        name: 'KIRBY - SIG',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1Lc2OMvRCDWEPHFLFDR0C3FWl_imJuPyP',
        name: 'SIGGY - CHU',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1H4LlDKfWK0euc3isjgY71sr2wXBVVs4B',
        name: 'VICE CITY MALL',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1yO1tXXsqX7l0FScbKXhkypsEvWhH7E51',
        name: 'JOGGIN',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1ZJ78z15R92Wsbwf3mtcI_qNOGHh6C47U',
        name: 'SIG67',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1TY9l6JzIptDJSm_ge1SV8kAKiSNOF8IA',
        name: 'MORE THAN',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1e5fGGdlLLTAb8EEzMQSX-fMSwZUQwxF6',
        name: 'SIGGIN SERENE',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1bg2zbTezom849kJWjSF-OSTuwiMzkw9X',
        name: 'HOPE FOR SKIBS',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1nTY6fH1AtwToduWh1hatCn40Xj65Z28w',
        name: 'COOKIN',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1TkAta6lwg1y0mZn858r4JYNKbPffIqRL',
        name: 'MATH GODS',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1Ll0nKKab0tPJerFBhozJFsqk4b73W2Bs',
        name: 'CROWN THE SIGSTER!',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '14hL53eHDccWj4Q_ANFZitQkYzeFyOvaF',
        name: 'CONNECT WITH NATURE!',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1GmwgmYAmiSG24BvcsFCsSL4SBeqXmmZk',
        name: 'CRACKIN CLAWS!',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1_ow3_WIdHqK2qpBB7XmuDqyik0E32bE8',
        name: 'TUNG TUNG TUNG!',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1gdxlWiTIJbp19tOfKbcjeAHKyM6Esgwh',
        name: 'PLUSHY POWER!',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1HFyJEL2WL3t_8xTF3LURTvs_v2XmRvgw',
        name: 'SIGMA OVER EPSILON',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1nllsLpmVYc-b6WQrxSp1w6im6RV6jQ4i',
        name: 'EMO SIGGIES AND DA PLUSHIE POSSE',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1smnFeV-2Yd8Y0LqQav5eZEDykSxczZgz',
        name: 'HETEROSCEDASTICITY!',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1S28nEW89pbHXZL7tlbuq2Wt9VtUhDUSJ',
        name: 'SIGGIES PUMP THE JAM!',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1AbQvyG1WfXMEEErzDzgyFm8Qm9bjJzXJ',
        name: 'SIGGIES EATN GOOD',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1Gf4bMo-jpGmj2iFYrbOiWKM4shGNjqW7',
        name: 'HOW SIGMA IS NOW?',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '16241cN6f6at0Flh0C6bufzQXhWqcUJgz',
        name: 'SIGGIES HIT DA STREET!',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1X52Rg9yS_4bzjEGrcsv-3Kpp3KNLFp2m',
        name: 'OPERATION BOUNCE',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '13m_ARuhz9M9jBajeaDXdiVTSHhuNiFQm',
        name: 'CARROTS NOT CANDY',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1Chn6XlTMVceilipGGma5CJzny1ZnfmPa',
        name: 'EMOose',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1_hYtEzmj2xMOn-EC24IBBBDZiVVXlZ4m',
        name: 'CHOPPIN THE SIG LOG',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '17GF7y3NB6VMOFpriP0D_wzQRecu-sCd_',
        name: 'SCS',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1Mi_PkxJSV_IBcenVv28NHLnnGONAnu6V',
        name: 'NURTURE THAT SIGMA',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1H4SK6tLHhh2U_S9RkyhRUhWW_2FEU8_7',
        name: 'ALL DA TAMM',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1ok1hvHf4idUJ5up5gIq_Q7avuOr0QL16',
        name: 'SIG LOG',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1AwGb5nOoiKrRpCb27UboSLQdUVIOTxQ5',
        name: 'SIGMA DISCO',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1p-nregchqfAI99laqIU_4yPyHaucJHFz',
        name: 'SIGMAS DA THANG MANG!',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1-ijaWmI7zrc-xndYpm9LgsCn5N4_fIje',
        name: 'WHO LET THE SKIBS OUT?',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1JPVjWAASplOvGrvLKIzDARjwDIMDldO9',
        name: 'SIGNS OF SIGMA',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1ijZH353w--t_WHbNuHLOhkDB0NTy_pz8',
        name: 'PEACE AND CLARITY',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1bSSOH82QSzIEw5w5sNVFSXOjNxwBPkv6',
        name: 'SIGMA SCHOLARSHIP',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1JA8hOilEXpbAV_nUB-u5ZO1rf4YwewO2',
        name: 'PALOMINOS',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1pmZBUxWbL_UHYOzfqSpT0ikkUiGAJ22o',
        name: 'ABOVE THE MEAN',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1wJwDXgJthGl2HAD3HZ213UzZ-9A4qcBO',
        name: 'MATH ROCKS!',
        description: 'A collection of cool rocking toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '180HT1V0-HWwKuug_dMsXIrlQkKEcqDzv',
        name: 'SIGGIN STYLE',
        description: 'A collection of cool rap toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '15tSXyTvxzTkNFmdC6EOG4Z27c2oN7ZFC',
        name: 'ACADEMIC BIGGIE!',
        description: 'A collection of cool rap toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1OCI5pQOfhxnEEFjXoQU2z0t2Od8u4m7R',
        name: 'SIGGIN RIGHT!',
        description: 'A collection of cool rap toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '14Q6qnepT8NLCZkcHrkvNaZwOPUDGCByD',
        name: 'SIGS LOVE DEM MIDS',
        description: 'A collection of cool rap toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1pWSCJuqyPUUrrDToYFT7EVXnPEbEyURj',
        name: 'GO SIG OR GO HOME',
        description: 'A collection of cool rap toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1eCKXvD5u9Fl-0DjVLa3sQseI21U4L25-',
        name: 'SIGMA SCHOLAR SOCIETY',
        description: 'A collection of cool rap toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1qP6R-jUqQFB1jiYwu2VDnwTMS-868Y4f',
        name: 'SIGMA SCHOLAR MAPLE FEST',
        description: 'A collection of cool folk toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1QDqEaAT7hIbdEBiE15nysViOXwEYjBS9',
        name: 'SIGFEST',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
       {
        id: '1r-exIv9mq1v4OXHN-EHwK8fV0WzCY6WQ',
        name: 'SIGMASONIC',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1KmHNLXFIqZBhZKFrtTvciu55BIAPi6du',
        name: 'SIGGIN LIFE',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1UxEZTbwkxiHv9fA38-IE_Jtzl1HhGZbg',
        name: 'THE SIGSTERS',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1NDiVY6DGlnGKJqwZCnpgyadqK0dSfQdV',
        name: 'SIGMA SCHOLAR SYMPOSIUM',
        description: 'A collection of cool toonz.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1c97kTK5bukf736HxHFM3HbyVRQqU6BTm',
        name: 'LEARNING PODCASTS',
        description: 'A collection of cool podcasts.',
        tags: ['flex', 'math', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '16kbkEO6Y60t3TmwzDXgmazmhFcVv9q_m',
        name: 'MTN COWS',
        description: 'A collection of cow vibes.',
        tags: ['flex', 'farm', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '14T20lmsQZWCeUt3X812EF_b3_8iQBjFY',
        name: 'DRONE LAB',
        description: 'A collection of lab vibes.',
        tags: ['flex', 'latin', 'tech', 'community', 'sigma scholars']
      },
      {
        id: '1WiZTOe_weUHdeT1KLvzlmTTEDR4aZ1uJ',
        name: 'BALLOON FEST',
        description: 'A collection of lake festival vibes.',
        tags: ['flex', 'folk', 'nature', 'community', 'sigma scholars']
      },
      {
        id: '1I8t38d-7zD_itDlqmQtgYDZuMZIIlTJM',
        name: 'SIGMA LAKE JAZZ',
        description: 'A collection of lake jazz vibes.',
        tags: ['flex', 'folk', 'nature', 'community', 'sigma scholars']
      },
      {
        id: '1YcG9pLj-mUA9nODsh7Cu2F2_g0Qkvxo8',
        name: 'FRENCH CAFE JAZZ',
        description: 'A collection of french jazz vibes.',
        tags: ['flex', 'folk', 'nature', 'community', 'sigma scholars']
      },
      {
        id: '1VlQY6GBUMg2fL5vDIFGtVfw4g0PsT2dX',
        name: 'LIL SIGGY MEMES',
        description: 'A collection of meme vibes.',
        tags: ['flex', 'folk', 'nature', 'community', 'sigma scholars']
      },
      {
        id: '1Z-4cuP2hxUYuqyUgCG1ZGnOigoNjxRWd',
        name: 'SIGGY ADA',
        description: 'A collection of nom Ada vibes.',
        tags: ['flex', 'rnb', 'nature', 'community', 'sigma scholars']
      },
      {
        id: '1G0Pqh-PMPW9k5ZVTcFbPOKTnE4aZb-B9',
        name: 'SIGGIN EATS',
        description: 'A collection of nom nom vibes.',
        tags: ['flex', 'rnb', 'nature', 'community', 'sigma scholars']
      },
      {
        id: '1un--b1swg3apomkhux1YOEStsPMaRjJc',
        name: 'SIGGIN EVANGELICAL',
        description: 'A collection of uplifting vibes.',
        tags: ['flex', 'rnb', 'nature', 'community', 'sigma scholars']
      },
      {
        id: '1oaUqM3ikFevoxz9jr5nqoLF3R2hTmtyJ',
        name: 'SIGGIN EMOS',
        description: 'A collection of emo vibes.',
        tags: ['flex', 'rnb', 'nature', 'community', 'sigma scholars']
      },
      {
        id: '1W9CQZBnYS9SyFrBJL6ZSx-F_93eGp4g3',
        name: 'SIGGIN COUNTRY',
        description: 'A collection of country vibes.',
        tags: ['flex', 'rnb', 'nature', 'community', 'sigma scholars']
      },
      {
        id: '1R8UpYma0W6qlhydAiuDs0DCrZWKTxeQV',
        name: 'Sigma Sands Yeh',
        description: 'A collection of beach vibes.',
        tags: ['flex', 'rnb', 'nature', 'community', 'sigma scholars']
      },
      {
        id: '1bmloe9vAtnhDHuA1YTVbrKt4mhHsKHBp',
        name: 'Brown Noise Plus',
        description: 'A collection of chill vibes.',
        tags: ['flex', 'rnb', 'nature', 'community', 'sigma scholars']
      },
      {
        id: '1yWqXiiEZ-13DDaCZjv0hzfSSgYL-yZ0e',
        name: 'Sigma Scholar World',
        description: 'A collection of Scholar World vibes.',
        tags: ['flex', 'rnb', 'nature', 'community', 'sigma scholars']
      },
      {
        id: '1sGP4hNxgcMtTqWwFbcVEVbSB7TU0UsN2',
        name: 'YZ Deploy',
        description: 'A collection of mountain vibes.',
        tags: ['flex', 'rnb', 'nature', 'community', 'sigma scholars']
      },
      {
        id: '13e76uIOEmPhedxsTLNnEwDlmvOaoswJC',
        name: 'ATV Deploy',
        description: 'A collection of mountain vibes.',
        tags: ['flex', 'rnb', 'nature', 'community', 'sigma scholars']
      },
      {
        id: '1obYHpkwrZN58YC0iM4lgmw5jn9IViI_A',
        name: 'Sigmas Deploy',
        description: 'A collection of big boi vibes.',
        tags: ['flex', 'rnb', 'nature', 'community', 'sigma scholars']
      },
      {
        id: '16s7F9iVAxmaZ7tKl7KkfK3nOcQ9UA3TL',
        name: 'Sigma Jazz',
        description: 'A collection of Jazzy vibes.',
        tags: ['jazz', 'rnb', 'nature', 'community', 'sigma scholars']
      },
      {
        id: '1DVVnsOllmYTcqAXQGX7WkyzSFzeyZswb',
        name: 'CSD',
        description: 'A collection of CSD vibes.',
        tags: ['rap', 'rnb', 'nature', 'community', 'sigma scholars']
      },
      {
        id: '1lOoKfNpSJDF0PRumn0DN_RiQCKOWzQPF',
        name: 'Game Jam',
        description: 'A collection of game jam vibes.',
        tags: ['rap', 'rnb', 'nature', 'community', 'sigma scholars']
      },
      {
        id: '120nTlemlCF2dYWKGlPMpr7TLC1MAXYVF',
        name: 'Salon',
        description: 'A collection of salon vibes.',
        tags: ['rap', 'rnb', 'nature', 'community', 'sigma scholars']
      },
      {
        id: '1KuQ11TGFEJej30ZxMHN67Pg7cz3Krz9m',
        name: 'Fanueil Hall',
        description: 'A collection of Boston vibes.',
        tags: ['rap', 'rnb', 'nature', 'community', 'sigma scholars']
      },
      {
        id: '1TUZj2YjIBDQylq1gbuSRzi03hLMGSUG-',
        name: 'Newbury Comics',
        description: 'A collection of Boston vibes.',
        tags: ['rap', 'rnb', 'nature', 'community', 'sigma scholars']
      },
      {
        id: '1uRpTBYaoahvSsw_NDY6cBjYAXljPuMgu',
        name: 'Fenway',
        description: 'A collection of Fenway.',
        tags: ['rap', 'rnb', 'nature', 'community', 'sigma scholars']
      },
      {
        id: '1f0pqFCla3o84-FbXaB041P-ceZ0nnTek',
        name: 'BDAY',
        description: 'A collection of Birthday Toonz.',
        tags: ['rap', 'rnb', 'nature', 'community', 'sigma scholars']
      },
      {
        id: '17ocLf6nhrwgrm3ws04KFz94q2C2tuuxo',
        name: 'Sigma Sisters',
        description: 'A collection of Sigma Sister Toonz.',
        tags: ['rap', 'rnb', 'nature', 'community', 'sigma scholars']
      },
      {
        id: '1zon9SRIZ1rGWHsHsZm2F7umZDMcrvGJu',
        name: 'Springtime Unity',
        description: 'A collection of Sigma Twin Toonz.',
        tags: ['rap', 'nature', 'community', 'sigma scholars']
      },
      {
        id: '1t6XkiO6JRcQC-GwIYxX5WopIe-zgvPL4',
        name: 'Spring Scholar Shop',
        description: 'A collection of Sigma Toonz.',
        tags: ['rap', 'nature', 'community', 'sigma scholars']
      },
      {
        id: '1q9a1oInU7kbqraACMzV_vae3Ie4qw2OS',
        name: 'Waterfall',
        description: 'A collection of Sigma Toonz inspired by the Waterfall project.',
        tags: ['rap', 'nature', 'community', 'sigma scholars']
      },
      {
        id: '1kiHv3lP6b60ZL7l6PoRGahK7Aeyf6Yb_',
        name: 'Sigma Scholars Classical',
        description: 'Classical music compilation.',
        tags: ['classical', 'sigma scholars', 'community']
      },
      {
        id: '1fgN77TTv_umwYVVsmWoVFNV7AT-Q2Vhb',
        name: 'Spring Culture',
        description: 'The Spirit Upbeat Sigma.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '1Ii1tZeoms110nOBLWIOiO--T6M0Tw6EW',
        name: 'MILITARY GRADE',
        description: 'The Spirit Upbeat Sigma.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '1pCmGbVMWNxWo-gHDrvuMR_mkMxZYdH__',
        name: 'FISHIN',
        description: 'The Spirit Upbeat Sigma.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '1N_kto8GxOXMpAJ4huO41m-4fdjtZdWax',
        name: 'MOOSE JUICE SPRING',
        description: 'The Spirit Upbeat Sigma.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '16vctHFecT4XgfiWmi-MXrvbJlV6VPMRw',
        name: 'NASA',
        description: 'The Spirit Upbeat Sigma.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '1zzbUHt1lABP0Jy1JysGtzRMzlrNYaP9h',
        name: 'LETS GET SIGGIN',
        description: 'The Spirit Upbeat Sigma.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '11jPyMic71R6kKW1l37mhDuoXlydcf69Q',
        name: 'FREE MATH TUTORING',
        description: 'The Spirit Upbeat Sigma.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '1soTUH2ExbS7CWtCPsJ9_MeoIGSXIXGNv',
        name: 'GLOW UP',
        description: 'The Spirit Upbeat Sigma.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '1maN8axrDN221p-FcZgePmdVVZRfEK4wB',
        name: 'U to A',
        description: 'The Spirit Upbeat Sigma.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '1NJ9_cl4y1CZ8CAKwkPKLiBCBibcl_ibK',
        name: 'SIGS LOVE THE MIDS',
        description: 'The Spirit Upbeat Sigma.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '1XCckoMbFZh23v4uhukRAaMJtF2fqimOe',
        name: 'Mid to Sigma',
        description: 'The Spirit Upbeat Sigma.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '1QxoqYARjxJ6V73TalzrjGCTvipYmhtr_',
        name: 'Spring Thang',
        description: 'The Spirit Upbeat Sigma.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '1kHonjtSDt2zDisIjK9L22NQRV3gurFJ8',
        name: 'ANYTHING BUT A BACKPACK',
        description: 'The Spirit Upbeat Sigma.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '1k42-P7_05lNiufkcZawVcjD8kKx8CA7V',
        name: 'SIGMA SANDS',
        description: 'The Spirit Upbeat Sigma.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '1J1ctpdVPmL39LFWx_zKCPbt8raXCevp3',
        name: 'MARDENS',
        description: 'The Spirit Upbeat Sigma.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '13ThYWJtbjpKwMOWZkWj3_rVsBRRcvmQU',
        name: 'Siggin Safari',
        description: 'The Spirit Upbeat Sigma.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '1sfrvKiDWTplNGpzQ8b3ylK3KIzjgr0gX',
        name: 'Siggin and Diggin',
        description: 'The Spirit Upbeat Sigma.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '1IN6tuEDiMAizTRRZd_wioD3IpMV0jHD5',
        name: 'Upbeat Siggin',
        description: 'The Spirit Upbeat Sigma.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '1SDlz_EzKkC7xorPgqEvWvKJUXN21y6Z2',
        name: 'Twins Siggin',
        description: 'The Spirit of Sigma.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '1lFcBOSNu7eOWUB3ZT2FhyGAMNl0Bprig',
        name: 'Sigma Spirit',
        description: 'The Spirit of Sigma.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '1mT1-PxRDKnbAYyA0HMpcxsCHKL7mGPze',
        name: 'Twin Scholars',
        description: 'Twin Scholars.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '1toZVQe2UUT911hhZSBdSDn6CD3dS6XLm',
        name: 'Ponies',
        description: 'The Spirit of Sigma Ponies.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '1lziPo4U99epfNCeEr0wq1fLn4b8tbnbD',
        name: 'Big Sig and the Pegasi',
        description: 'The Spirit of Sigma.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '1IW3kOjpeDmaC145Q_wDBwpcQnKvPL4EJ',
        name: 'Africa',
        description: 'The Spirit of Africa.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '1W42a0DiOhTFPI3s5eRFM8Gxze56Q29-a',
        name: 'Sigma Scholar Shop',
        description: 'Skib Kid at da window of the shop.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '1JhGgrK5I4W8QuRdA0ZCXnYxts5zWh7Kr',
        name: 'Moose Juice Ministry to Skibs',
        description: 'Skib Kid at da window.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '1Z7tMZqHuK9_CmDz78o7nKaDp_hO5nxWQ',
        name: 'My Melody',
        description: 'My Melody at da window.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '1wWNcemxR544OWeehBlK_W-hTLEsvK6wK',
        name: 'Moose Juice Cafe',
        description: 'Mighty Moose at da window.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '1dQHVVXgVyoGkuPpzHirOfvS4Fk1ZMv3k',
        name: 'Hello Kitty',
        description: 'Hello Kitty at da window.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '1EyIiHmJL9jra_XLr5CVu9g7TtHKBy-55',
        name: 'Batz-Maru',
        description: 'Batz-Maru at da window.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '1k1UM0ulajZJWRyrBmjGVtPnnfJemr9NH',
        name: 'Gween Bean',
        description: 'Gween Bean at da window.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '1qYo5ZukxpAg3BFBPsoCG7tMP5QLphgHw',
        name: 'Milhouse',
        description: 'Milhouse at da window.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '1DAW0SUAKYsPXPCi-28g4c_kpeRmNexI6',
        name: 'Peppa',
        description: 'Peppa at da window.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '1UJWpan6A1hkmHx-ZlMdud8K6ZH4zemBm',
        name: 'Amelia',
        description: 'Amelia at da window.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '1f0h9NHLDAMbJrnyY8hiO-THdlGzojid0',
        name: 'Chica',
        description: 'Chica at da window.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '1JuAUtI9qoEwDpsW1g3HUCBR9CicyA-yr',
        name: 'Elmo',
        description: 'Elmo at da window.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '1iL9UxeBDUUE1WndNO-8YP-RN0XSH2UpO',
        name: 'Monsters Inc',
        description: 'Sulley and Mike at da window.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '1Q_835Xw37gq4GxN-YzsBbZIojzWH2Op5',
        name: 'Fredy Fazbear',
        description: 'Freddy at da window.',
        tags: ['window', 'sigma scholars', 'community']
      },
      {
        id: '18EGclnwjYSOMODe0H-ALGLwqgYXu24o2',
        name: 'Plushy Bounce',
        description: 'Chill Hiphop.',
        tags: ['hiphop', 'sigma scholars', 'community']
      },
      {
        id: '1o1TFFR6YbwDFXIjwpVm1DHpEofTc9t3J',
        name: 'Big Sig Crush Da Skib',
        description: 'Competetive learning.',
        tags: ['sigma scholars', 'community']
      },
      {
        id: '1aI0lHvYLDjbUoru9oz5Ws1L8VRnX3Hco',
        name: 'Doo-wop',
        description: 'Sock hoppin.',
        tags: ['sigma scholars', 'community']
      },
      {
        id: '1mprU6ic-pagAAmirSgHtAGcnzX7aBlXf',
        name: 'Saucy Sigs',
        description: 'Thumpin.',
        tags: ['sigma scholars', 'community']
      },
      {
        id: '1o6qt4yth692ReP0Tq9t4aHvwubWlRusR',
        name: 'Mount Sigma',
        description: 'Country.',
        tags: ['sigma scholars', 'community']
      },
      {
        id: '1s01ytEhirOBuFLTjCjlIwgPj2IXagC9j',
        name: 'Boss Battle',
        description: 'Skib Bustin.',
        tags: ['sigma scholars', 'community']
      },
      {
        id: '1HJwFuS38QYY4mCMCwGHmMg986r-_Kbtu',
        name: 'It Starts with Math',
        description: 'Rising Together.',
        tags: ['sigma scholars', 'community']
      },
      {
        id: '12SNeimgmMEdHA8ix45uKTlp2p2q-cRcv',
        name: 'Lil Siggy in Da City',
        description: 'Country gal goes sigma.',
        tags: ['sigma scholars', 'community']
      },
      {
        id: '1MvZyev8Tc8uZddmpeP-UZbhctnCyyzcO',
        name: 'Sigma Scholar Pants',
        description: 'New Pop.',
        tags: ['sigma scholars', 'community']
      },
      {
        id: '1VGPcB2-L5psCFluIzdY95MJCx43RMer2',
        name: 'We thank the Mids and Skibs',
        description: 'Country.',
        tags: ['sigma scholars', 'community']
      },
      {
        id: '1XDSTqVL2ylweu1J_HLgNcw4seyhg6f0-',
        name: 'Moose Juice Party',
        description: 'Bouncy.',
        tags: ['sigma scholars', 'community']
      },
      {
        id: '1hEDZieB-jc2HD8j07Vz-DtfXVmEbJF5J',
        name: 'SIGMATOPIA',
        description: 'Mix it up!',
        tags: ['sigma scholars', 'community']
      },
      {
        id: '1Bwh7BPfxdG0fl0Jgvejmput3001yJsmb',
        name: 'Heart Warming',
        description: 'Love and Peace',
        tags: ['sigma scholars', 'community']
      },
      {
        id: '1APpe9Hv5CEIs4pQrLW4YcA57FVb_xDv3',
        name: 'Sigma Scholars Pathway',
        description: 'A collection of Sigma Toonz inspired by the Sigma Scholars Pathway project.',
        tags: ['rap', 'sigma scholars', 'community']
      },
      {
        id: '1b3wtCCqjSExDotilcSlXRdWgrXa0p_bO',
        name: 'Trail Vibes',
        description: 'Sigma Scholar Toonz wit dat Trail Vibe.',
        tags: ['nature', 'sigma scholars', 'community']
      },
      {
        id: '1pEaSkdI6TcrdjJx8VaWX_q7CQpuzBpfp',
        name: 'Meadow Munchies',
        description: 'A collection of Sigma Toonz inspired by Nature.',
        tags: ['nature', 'sigma scholars', 'community']
      },
      {
        id: '19gVvLwgfrWbnkolrKPwHBz_zv2CV6TBH',
        name: 'Ski Lake',
        description: 'A collection of Sigma Toonz inspired by lake water sports.',
        tags: ['nature', 'sigma scholars', 'community']
      },
      {
        id: '1mWj536qxqfH_okE2yeeiIuUD9JZ7N3vJ',
        name: 'Chill Hop Instrumentals',
        description: 'Sigma Scholar Instrumentals wit dat Chill Hop Vibe.',
        tags: ['chill', 'sigma scholars', 'community', 'lofi']
      },
      {
        id: '1hLsS_6HIkg9kK7Lux3I4MMR_sjtUbe2m',
        name: 'Meadow Dancing',
        description: 'Sigma Scholar Instrumentals wit dat dancin vibe.',
        tags: ['dance', 'sigma scholars', 'community', 'lofi']
      },
      {
        id: '1ON4laMBkMR1YqOFOlLD_GiDaD2M6iiTv',
        name: 'Say What',
        description: 'Promoting good listeners.',
        tags: ['service', 'sigma scholars', 'community', 'lofi', 'jazz']
      },
    ];
    
    this.initEventListeners();
  }

  // Initialize event listeners
  initEventListeners() {
    document.addEventListener('DOMContentLoaded', () => {
      // Show/hide community library button in folder manager
      const communityLibBtn = document.getElementById('community-lib-btn');
      if (communityLibBtn) {
        communityLibBtn.addEventListener('click', this.toggleCommunityLibrarySection.bind(this));
      }
      
      // Add event listeners to top-level community library buttons
      document.querySelectorAll('.community-library-btn, .browse-community-btn').forEach(button => {
        button.addEventListener('click', this.openCommunityLibrary.bind(this));
      });
    });
  }

  // Toggle the community library section visibility
  toggleCommunityLibrarySection() {
    const communitySection = document.getElementById('community-library-section');
    if (communitySection) {
      communitySection.classList.toggle('active');
      
      // Update button text
      const communityLibBtn = document.getElementById('community-lib-btn');
      if (communityLibBtn) {
        if (communitySection.classList.contains('active')) {
          communityLibBtn.innerHTML = '<i class="fas fa-times"></i> Hide Community Library';
          this.renderCommunityFolders();
        } else {
          communityLibBtn.innerHTML = '<i class="fas fa-book"></i> Browse Community Library';
        }
      }
    }
  }

  // Render the community folders in the UI
  renderCommunityFolders() {
    const communityFoldersContainer = document.getElementById('community-folders');
    if (!communityFoldersContainer) return;
    
    communityFoldersContainer.innerHTML = '';
    
    this.communityFolders.forEach(folder => {
      const folderElement = document.createElement('div');
      folderElement.className = 'community-folder';
      
      // Create the HTML for the folder
      folderElement.innerHTML = `
        <div class="folder-header">
          <h3 class="folder-name">${folder.name}</h3>
        </div>
        <div class="folder-description">${folder.description}</div>
        <div class="folder-id">${folder.id}</div>
        <div class="folder-tags">
          ${folder.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
        <button class="add-community-folder-btn" data-folder-id="${folder.id}" data-folder-name="${folder.name}">
          <i class="fas fa-plus"></i> Add to My Folders
        </button>
      `;
      
      communityFoldersContainer.appendChild(folderElement);
    });
    
    // Add event listeners to the Add buttons
    document.querySelectorAll('.add-community-folder-btn').forEach(button => {
      button.addEventListener('click', this.addCommunityFolder.bind(this));
    });
  }

  // Add a community folder to the user's folders
  async addCommunityFolder(event) {
    const button = event.currentTarget;
    const folderId = button.dataset.folderId;
    const folderName = button.dataset.folderName;
    
    try {
      // Check if folder already exists in the database
      const existingFolder = await sigmaToonzDB.getFolderByDriveId(folderId);
      if (existingFolder) {
        alert('This folder is already in your collection!');
        return;
      }
      
      // Get the community folder details
      const communityFolder = this.communityFolders.find(folder => folder.id === folderId);
      if (!communityFolder) {
        alert('Error: Folder information not found');
        return;
      }
      
      // Save to IndexedDB
      await sigmaToonzDB.addFolder({
        folderId: folderId,
        name: folderName,
        tags: communityFolder.tags
      });
      
      // Show success message
      button.innerHTML = '<i class="fas fa-check"></i> Added to My Folders';
      button.disabled = true;
      
      // Update the folders list if folder manager is open
      if (folderManager) {
        folderManager.loadFolders();
      }
      
      // Reset button after 2 seconds
      setTimeout(() => {
        button.innerHTML = '<i class="fas fa-plus"></i> Add to My Folders';
        button.disabled = false;
      }, 2000);
      
    } catch (error) {
      console.error('Error adding community folder:', error);
      alert('An error occurred while adding the folder');
    }
  }

  // Open the folder manager and community library section
  openCommunityLibrary() {
    // First, open the folder manager
    if (folderManager) {
      folderManager.openFolderManager();
      
      // Then, after a short delay to ensure the folder manager is open
      setTimeout(() => {
        const communitySection = document.getElementById('community-library-section');
        if (communitySection) {
          communitySection.classList.add('active');
          
          // Update button text
          const communityLibBtn = document.getElementById('community-lib-btn');
          if (communityLibBtn) {
            communityLibBtn.innerHTML = '<i class="fas fa-times"></i> Hide Community Library';
          }
          
          // Render the community folders
          this.renderCommunityFolders();
        }
      }, 100);
    }
  }
}

// Initialize the community library
const communityLibrary = new CommunityLibrary(); 
