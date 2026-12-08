// ================================
// LINK PORTAL SDM
// ================================



const menuData = [
    {
        title: "Dashboard",
        icon: "fa-solid fa-gauge-high",
        type: "page",
        page: "dashboard"
    },

    {
        title: "Data SDM",
        icon: "fa-solid fa-users",
        children: [

            {
                title: "Data Pegawai",
                icon: "fa-solid fa-chalkboard-user",
                children: [

                    {
                        title: "TA 2021/2022",
                        type: "link",
                        url: "https://docs.google.com/spreadsheets/d/1d4rv-0z6Qk5yRO-45MiOBwX48PZsnyIt/edit?usp=sharing&ouid=114555098580813686441&rtpof=true&sd=true/"
                    },

                    {
                        title: "TA 2022/2023",
                        type: "link",
                        url: "https://docs.google.com/spreadsheets/d/1y7aziDCoEU5DLpKK0fqb6yF5Yct6X3xw/edit?usp=sharing&ouid=114555098580813686441&rtpof=true&sd=true"
                    },

                   {
                        title: "TA 2023/2024",
                        type: "link",
                        url: "https://docs.google.com/spreadsheets/d/1zEaVFAvzW4LLj8pr71gbjRCcy8Ndixs5/edit?usp=sharing&ouid=114555098580813686441&rtpof=true&sd=true"
                    },

                   {
                        title: "TA 2024/2025",
                        type: "link",
                        url: "https://docs.google.com/spreadsheets/d/10p-24oA6M3i4WNovu2UqNc4BKWkrWSyX/edit?usp=sharing&ouid=114555098580813686441&rtpof=true&sd=true"
                    },

                   {
                        title: "TA 2025/2026",
                        type: "link",
                        url: "https://docs.google.com/spreadsheets/d/1tir9AneYViN-H-quQKq4T7l1ArUmX8W0/edit?usp=sharing&ouid=114555098580813686441&rtpof=true&sd=true"
                    },

                    {
                            title: "TA 2026/2027",
                            icon: "fa-solid fa-users",
                            type: "page",
                            page: "pegawai"
                    },

                ]
            },

            {
                title: "Cuti Pegawai",
                icon: "fa-solid fa-user-tie",
                type: "link",
                url: "https://docs.google.com/spreadsheets/d/15-DYuzWHvwToOPnnKmMjV3flRGuNULLS/edit?gid=1346403401#gid=1346403401"

            },
            {
                title: "Presensi",
                icon: "fa-solid fa-chalkboard-user",
                children: [

                    {
                        title: "TA 2024/2025",
                        type: "link",
                        url: "https://docs.google.com/spreadsheets/d/1X8qpa7UX9lCG9kuPsb7Xwemn4kQRpGDh/edit?gid=1287646145#gid=1287646145"
                    },

                    {
                        title: "TA 2025/2026",
                        type: "link",
                        url: "https://docs.google.com/spreadsheets/d/1pj3th47LysN2ZvOrSg5wbwFIZhA7fQyr/edit?usp=sharing&ouid=114555098580813686441&rtpof=true&sd=true"
                    },

                   {
                        title: "TA 2026/2027",
                        type: "link",
                        url: "https://docs.google.com/spreadsheets/d/1iRiYa3buRqNIj9Wsx_dYedoVsPXhyEWA/edit?usp=sharing&ouid=114555098580813686441&rtpof=true&sd=true"
                    },

                    
                ]
            },
            {
                title: "Beasiswa",
                icon: "fa-solid fa-chalkboard-user",
                children: [

                    {
                        title: "S1 UBS",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1r1pDCGoL6yshFWBez5yaHMHUR2Kxhqbs"
                    },

                    {
                        title: "S2",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1Ub3O_2JcMF6ckWPmnUEhI006_GTfTqnl"
                    },

                   {
                        title: "S3",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1xugAuVT3lnkmiFgZlWNvjhbjQnwWpcKQ"
                    },

                    
                ]
            },
{
                title: "Wajib Lapor Tenaga Kerja",
                icon: "fa-solid fa-chalkboard-user",
                children: [

                    {
                        title: "2019",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1U-k1ptTiheXp_oQARJKBzL5ZOgE-30cM"
                    },

                    {
                        title: "2020",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1Hb1lQZ0-DEqEI4k98d4OxjaeaeeRtinL"
                    },

                   {
                        title: "2021",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1SX824Yl9LUv3Teqos272ijyObd1UUsUH"
                    },

                    {
                        title: "2022",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1q5LiRkdyyCX0_bzqvBZMbBAoNlUwBSZk"
                    },

                   {
                        title: "2023",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1OSnFk4QMs3PT8AtIqvoIIY-AFfZ5gRBU"
                    },

                    {
                        title: "2024",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1wzopMY6ff7GyNwyos62osOkAQDeg7aEU"
                    },

                     {
                        title: "2025",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1IBdUsNVBfKjNmdCYfa953HGSZWvKAzY_"
                    },

                     {
                        title: "2026",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1FP9TPM_wzgFLG4m2dHUgfroGz8p5yHbj"
                    },
                    
                ]
            },

              {
                title: "PKWT",
                icon: "fa-solid fa-chalkboard-user",
                children: [

                    {
                        title: "Format",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1d8L-XcnE3Di3XiAFLENm6Q5UXAX6wNdz"
                    },

                    {
                        title: "2025/2026",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1Z-09Pr2lOKO9xoIyhPcWF46BdzuFvex0"
                    },

                   {
                        title: "2026/2027",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1Y-8KmCfS69WHttp9KTPzRBTZum4IMGef"
                    },

                    
                ]
            },

      {
                title: "KKPK",
                icon: "fa-solid fa-chalkboard-user",
                children: [

                    {
                        title: "2016/2017",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/11LJv0DM-wjXC8MhFNrz2cUjG_JdFdT9z"
                    },

                    {
                        title: "2017/2018",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/19Y2G0z1hDqqtrA3NEnnmIw53ig385KVI"
                    },

                   {
                        title: "2018/2019",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1Or5suFxAgnGSnTKDhI2th8S_nj6wx11T"
                    },

                     {
                        title: "2019/2020",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/15jJADM5zqcYsspA-NN4LebY0ULnHvfAI"
                    },

                    {
                        title: "2020/2021",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1HLUYkOrrYOf6G3Ltadd9XN5jQqW0dnwf"
                    },

                    {
                        title: "2021/2022",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1pq8iYS1Lw7xiDoIW140ZDZvT6lYYhsk7"
                    },

                    {
                        title: "2022/2023",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1A3PyVJbScwVQsjwyvQCDkj_FXGulnL_7"
                    },

                    {
                        title: "2023/2024",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1Jl_oypBU0T7-ioEDwIMvWGT1VuClw4-0"
                    },

                    {
                        title: "2024/2025",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1Dotr_ZUKRIE_08GgwAnKmOUuy4n_Dnyx"
                    },

                    {
                        title: "2025/2026",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1bPEwBto9CoXd9e8z86jlPXuk0obcJB59"
                    },
                 
                ]
            },

            {
                title: "Satya Karya",
                icon: "fa-solid fa-notes-medical",
                type: "link",
                url: "https://drive.google.com/drive/folders/1mAdyNVAjMHg_5Q6skUPWXYxDuSIFpn2I"
            },
 
           {
                title: "Pensiun",
                icon: "fa-solid fa-notes-medical",
                type: "link",
                url: "https://docs.google.com/spreadsheets/d/1fxHj3QdUipWrkNfnAPFeT0Za56OtkOYR/edit?gid=143145026#gid=143145026"
            },            

            {
                title: "Pelatihan",
                icon: "fa-solid fa-notes-medical",
                type: "link",
                url: "https://drive.google.com/drive/folders/1nrMAh3YRDk1aRuP1TiLqsAkp96GslLyA"
            },

           {
                title: "Surat Peringatan",
                icon: "fa-solid fa-chalkboard-user",
                children: [

                    {
                        title: "SP 1",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1nkx7mMLhJ4VGsBmKy8I50Fix0R1Wpy-1"
                    },

                    {
                        title: "SP 2",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1zTg9N2exLnZPZv0R7wBd7TsWrzPy2_va"
                    },
                    
                ]
            },

             {
                title: "Surat Keputusan PY",
                icon: "fa-solid fa-chalkboard-user",
                children: [

                    {
                        title: "SK Pengangkatan",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1hW_ECCYDf6csaGTw2LSe7dKQVB09ZFBY"
                    },

                    {
                        title: "SK Golongan",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1X6rydbV3_E47dPGcQVetkOlKwye6up76"
                    },

                    {
                        title: "Penetapan Besarnya Manfaat Pensiun",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1zweD7NtEpXIzmTwa5DoHPDxXvqKdfO_N"
                    },

                    {
                        title: "SK Pemberhentian",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1OQV74tGND6LKeeQiPI1kakjJXgPsbSSO"
                    },

                    {
                        title: "SK Mutasi",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/18loEYdJ_qZ_OcFkCtisAP52lSH3jQ-7R"
                    },
                    
                ]
            },

            


            {
                title: "CSI & NPS",
                icon: "fa-solid fa-chalkboard-user",
                children: [

                    {
                        title: "2021/2022",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1X6umXcTF6dgN7mbs8VG08BbAlY2BUTqg"
                    },

                    {
                        title: "2022/2023",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1cEnKnpV5ShCwqJsLob-bywfs2s6hew70"
                    },

                   {
                        title: "2023/2024",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1zsJCIeIogf3rgzTeV9rZclOK56OyPDP3"
                    },

                   {
                        title: "2024/2025",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1uXciC5sHjOrj0k9aCf5VI19kUF2vcwsK"
                    },

                    {
                        title: "2025/2026",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1UJQWQKKfaT-ipC1sxIO-BFyjnw9W2RRb"
                    },

                ]
            },

            {
                title: "TOEFL",
                icon: "fa-solid fa-chalkboard-user",
                children: [

                    {
                        title: "2023/2024",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/183OlW5u0GMitwqSfjCpQQ7NNmJbokxip"
                    },

                    {
                        title: "2024/2025",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1Lul2r7XYjC7aqUlZJ4Q38vfumb8h-GY_"
                    },

                    {
                        title: "2026/2027",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1HCb3WtVOIecsRg7Wi2kM8TbEKVYVI6s2"
                    },
                    
                    {
                        title: "Rekap Penilaian TOEFL",
                        type: "link",
                        url: "https://docs.google.com/spreadsheets/d/1E0FVCIlCF5djkYsiF6uWJGAfhtKYPzD5/edit?gid=2052119437#gid=2052119437"
                    },
                ]
            },

             {
                title: "Perekrutan",
                icon: "fa-solid fa-chalkboard-user",
                children: [

                    {
                        title: "Daftar Pelamar",
                        type: "link",
                        url: "https://docs.google.com/spreadsheets/d/1_JFLy4Q1jSD6qu25Ln00Ufld33AgWw1m/edit?usp=sharing&ouid=114555098580813686441&rtpof=true&sd=true"
                    },

                    {
                        title: "Data Pelaksanaan Test",
                        type: "link",
                        url: "https://docs.google.com/spreadsheets/d/1w_DaNeAaT7CRkpK3MlQgCmhufuIIDUIh/edit?usp=sharing&ouid=114555098580813686441&rtpof=true&sd=true"
                    },
                 
                ]
            },



        ]

        
    },

    {
        title: "Administrasi",
        icon: "fa-solid fa-folder-open",
        children: [

           {
                title: "Masa Jabatan, Jumlah Siswa,Guru,PPDB",
                icon: "fa-solid fa-notes-medical",
                type: "link",
                url: "https://docs.google.com/spreadsheets/d/1yIMwBXbTzW2oe40z8a2UF_8f2mbR0DyO/edit?gid=1866704236#gid=1866704236"
            },

            {
                title: "Akta BPK PENABUR",
                icon: "fa-solid fa-notes-medical",
                type: "link",
                url: "https://drive.google.com/drive/folders/1O5fQ-54hg_L5VeHtI7Ezst7BcYzYyfj2"
            },

            {
                title: "Surat & Memo",
                icon: "fa-solid fa-folder-open",
                children: [

                {
                title: "2022",
                icon: "fa-solid fa-folder-open",
                children: [
                    {
                        title: "Januari",
                        type: "link",
                        url: ""
                    },

                    {
                        title: "Februari",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/17xReIcV2jtTQsqFXmgFRgdL2hwXkzCDy"
                    },

                    {
                        title: "Maret",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1xXX6TKITFMtR1ZwfPngMhqa7cgLwb776"
                    },

                    {
                        title: "April",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1PGQMFdaVJPZqA_1CwrNJj3_HxKuJIpz0"
                    },

                    {
                        title: "Mei",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1lvyj5k7Yo4mVEapGSQN3wKXxgr_Rnb8f"
                    },

                    {
                        title: "Juni",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1W21TaiKu7aAMttBGp4d1GUymahGGQMfY"
                    },

                    {
                        title: "Juli",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1-JPdo55M3zNQGJP6StiavkPSFe7ha57K"
                    },

                    {
                        title: "Agustus",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/12tX8UDTmHN9SXX_7ACHQmfWp50v3_DPa"
                    },

                    {
                        title: "September",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1eQeZBCnm4WYLAiOwxRKRsN-tGBScQztH"
                    },

                    {
                        title: "Oktober",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1gra6yruDtnQEjnS7Q90fcpTdi11Upmc8"
                    },

                    {
                        title: "November",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1Bd6ergA5W7wtOC8qUMvy6nBzlWhuleFH"
                    },

                    {
                        title: "Desember",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1AK-2ELx-yqos4Z1w6ohp20lndSOBajdn"
                    },

                         ]

                },

            {
                title: "2023",
                icon: "fa-solid fa-folder-open",
                children: [
                    {
                        title: "Januari",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1-CT73HhBBvDb04059W4tYS9lXxK_Lpmt"
                    },

                    {
                        title: "Februari",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1KOidgPw-INJZ_E-4xCogXIEO1Qflb8A_"
                    },

                    {
                        title: "Maret",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1u2UqZrCY6PC7DTIT3DF096vI-rnbzd12"
                    },

                    {
                        title: "April",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/10cOYtRK4QEAM3tc5yyIPMp8ydUTn0ku_"
                    },

                    {
                        title: "Mei",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1CycARDCEeB2nf0_FuYabb91wlVeWO6BJ"
                    },

                    {
                        title: "Juni",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1XhUQFRbE48bSC4aS6JMp_uBi2nUr2Y9w"
                    },

                    {
                        title: "Juli",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1wbL18-op-f9ME6phykjlhggpTg_TuJYZ"
                    },

                    {
                        title: "Agustus",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1rSZbBp2pyFSUaSsMhvqJtBTgWE_SlIxi"
                    },

                    {
                        title: "September",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1avA547_40lAuSTBhbtS5UFNs1DKHinYs"
                    },

                    {
                        title: "Oktober",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1eH0nQa9bcLsI5zp-uXSzoDr8Rt34Z8Pe"
                    },

                    {
                        title: "November",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1eaWY2PPnBXmKnYeFsn8wF7-0_MAlacor"
                    },

                    {
                        title: "Desember",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1BgnjQnGL505d8NvNjnnYXS171amfeyrw"
                    },

                         ]

                },

                {
                title: "2024",
                icon: "fa-solid fa-folder-open",
                children: [
                    {
                        title: "Januari",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1A1fDlF4Cj3iatqxqXv_GbBACYzkQJq1n"
                    },

                    {
                        title: "Februari",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1WEHsqr5xUq7u1vK-tDMl6iHHYuh9ut5s"
                    },

                    {
                        title: "Maret",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/10ruOFAhmzf71T2MLsRXgAwUfhqDcRVaI"
                    },

                    {
                        title: "April",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1qH9PFohVRUjGVwtR9z-u4rcmqU3ENypd"
                    },

                    {
                        title: "Mei",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1ua0Ij59x75YiZTQagyNxSktjHIK0sOmV"
                    },

                    {
                        title: "Juni",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1a-CmloDJihh90ZxW7UxzZb5Tgtyhsum6"
                    },

                    {
                        title: "Juli",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1qIv4SYgMTDYdO-pTG9fNKElAqte84FYR"
                    },

                    {
                        title: "Agustus",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1QVLAhazpS-VHn_vT2zl8wPZ3jDNSJg9p"
                    },

                    {
                        title: "September",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1y2vq8sfPcGLGjdFFEjEMpMGzDoEcpKxV"
                    },

                    {
                        title: "Oktober",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1Xk-lcT43-UWKjIEohx_dT8w90jRCM9I8"
                    },

                    {
                        title: "November",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1JJPafdF6wP12joiCvaZaQy-mAsIcaAQg"
                    },

                    {
                        title: "Desember",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1yXPTLEU8zw-zOI-Ts0jCztkiQbE7dJIf"
                    },

                         ]

                },

                {
                title: "2025",
                icon: "fa-solid fa-folder-open",
                children: [
                    {
                        title: "Januari",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1bgZsxgbNmsStMBVC69en1GJQYxIxX1AF"
                    },

                    {
                        title: "Februari",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1jKqJ7hrF7lbPku1dC8RP-VuT49p9IOTi"
                    },

                    {
                        title: "Maret",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1Ptc3U6ZwTk2WlxmWxwXeElFvCcar4IxJ"
                    },

                    {
                        title: "April",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1wKhUIfNsVY4GAtcai8GlyBuGpBcAihnm"
                    },

                    {
                        title: "Mei",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1QZThXeFyzAE3u9kLynUbS6UbLmA8JwdV"
                    },

                    {
                        title: "Juni",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1ePLSGUiKoBTYsYjbbkr5mLhu-D2m_3IB"
                    },

                    {
                        title: "Juli",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1Cl-4EJ6fRR3UDnfA-LE0_ww2GMMBl9tn"
                    },

                    {
                        title: "Agustus",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1UdhwG3ypfjjRXALtSlCzgALFnRi4DFse"
                    },

                    {
                        title: "September",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1o7GnV-ZvAdCwoGrlTa32vPinVOcg3u3f"
                    },

                    {
                        title: "Oktober",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1Teb9KL8bfNHgQ6AYlHW1BWXaHVUoLQh9"
                    },

                    {
                        title: "November",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1820xRulPj3I8UXwIqJCLNw773GqH4Na5"
                    },

                    {
                        title: "Desember",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1Xj3G3MAC04KzlyTIgG8JgOnsO5idtYaH"
                    },

                         ]

                },

                {
                title: "2026",
                icon: "fa-solid fa-folder-open",
                children: [
                    {
                        title: "Januari",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1GrO8Q3dIB4k9TcN90aseJ-_nofjIV0Ao"
                    },

                    {
                        title: "Februari",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1j6MpTf8fA3S_M4QLZIcxVue2xG7E4z8Q"
                    },

                    {
                        title: "Maret",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1j5JkTgR9OOZSpwdUgcVUO7W6oyt3YSvm"
                    },

                    {
                        title: "April",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1XEqR4WYEc1HRR2yxAph3th1QrmR9Itl1"
                    },

                    {
                        title: "Mei",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1774GWXJnCIxx7ammCCtE6tACIru_X3wP"
                    },

                    {
                        title: "Juni",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1tVTGe0yOixD8CfQPtDQFx__hYAoLQ9jb"
                    },

                    {
                        title: "Juli",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1Y9iWv6o2shHUAc_IjuidPlbbwNfpZ_sw"
                    },

                    {
                        title: "Agustus",
                        type: "link",
                        url: ""
                    },

                    {
                        title: "September",
                        type: "link",
                        url: ""
                    },

                    {
                        title: "Oktober",
                        type: "link",
                        url: ""
                    },

                    {
                        title: "November",
                        type: "link",
                        url: ""
                    },

                    {
                        title: "Desember",
                        type: "link",
                        url: ""
                    },

                         ]

                },


                          ]
            },

{
                title: "Hasil Monev",
                icon: "fa-solid fa-chalkboard-user",
                children: [

                    {
                        title: "2021/2022",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1_Fzgb0969mMUkUSpaV6RuPVGZzSFWo0K"
                    },

                    {
                        title: "2022/2023",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1sG7UYLYSv1s5G29dCRwVpSpnhKdpqbXi"
                    },

                   {
                        title: "2023/2024",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1oyQ_m8ruJDTLLHIyc80u-coJ1rC48oba"
                    },

                    {
                        title: "2024/2025",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1oNtEbA7-XbIAGYJ_Z4uE8TCwQ1gteXjd"
                    },

                    {
                        title: "2025/2026",
                        type: "link",
                        url: "https://drive.google.com/drive/u/0/folders/1bdYEnymmRcgeg1Z6oezyphPBMLJDhlA1"
                    },

                    
                ]
            },

            {
                title: "Berkas Tahun Ajaran",
                icon: "fa-solid fa-chalkboard-user",
                children: [

                    {
                        title: "2024/2025",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1-HO5ioSSGfTYihdYOZ0wN5M8jEFE8VIk"
                    },

                    {
                        title: "2025/2026",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1ENwb4lBdrdItdH0fiM4rvirKFvtS9i2M"
                    },

                   {
                        title: "2026/2027",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1hzoQfNGGSGufJoF4CcBSiS5M0FAUk9rg"
                    },

                    {
                        title: "2027/2028",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1yqhLeGNbnQbqAds8PLwXtjB_5EnRW9Ta"
                    },

                    
                ]
            },

            {
                title: "Sarpras",
                icon: "fa-solid fa-chalkboard-user",
                children: [

                    {
                        title: "Panjaitan TKK-SDK",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/17D2g1Vu3UyVPnrQ88eXjVWuCOimuRfI6"
                    },

                    {
                        title: "Rumah PENABUR Panjaitan",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1ZpUhEeSawMGEtw5TLeev0NpXdkUNhUM9"
                    },

                   {
                        title: "Perintis SMP-SMA-SMK",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1N-Gm4gvrzUCoDyywsbDx6Y-xueWKZPK4"
                    },

                    {
                        title: "Rumah PENABUR Perintis",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1H2whub2TFKTptPMddhBuxtudDHgjJyR8"
                    },

                    
                ]
            },
            {
                title: "Tanda Terima Surat",
                icon: "fa-solid fa-chalkboard-user",
                children: [

                    {
                        title: "2021/2022",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/19gtB_lH-QPrtzOSEaE4UKivU2UyxyBci"
                    },

                    {
                        title: "2022/2023",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1caNBhIu7sIFXJ1vn3-vbN-V0b8eRE1so"
                    },

                   {
                        title: "2023/2024",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/18a0q1t9_Y4ffplW0_xG9Tr1Lud5Umni0"
                    },

                    {
                        title: "2024/2025",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1V51zKKl8S_BaOMnaxDO5a4wFE5S5ybUc"
                    },

                   {
                        title: "2025/2026",
                        type: "link",
                        url: "https://drive.google.com/drive/folders/1mQSJSD3tLf5_HITku94ad_r4HiIgdSCW"
                    },

                   {
                        title: "TA 2026/2027",
                        icon: "fa-solid fa-file-signature",
                        type: "page",
                        page: "surat"
                    },



                    
                ]
            },





                 ]
    },

           {
                title: "Identitas Perusahaan",
                icon: "fa-solid fa-notes-medical",
                type: "link",
                url: "https://drive.google.com/drive/folders/1Z4abrXvs-X2ZXtxztokZyOLl3VU923gT"
            },


    {
        title: "Pengaturan",
        icon: "fa-solid fa-gear",
        type: "page",
        page: "setting"
    }

];
window.links = {

    dataGuru: "https://docs.google.com/spreadsheets/d/1yGOgpqghLp0qcc7HHle2GGaGArkOBP-i1WKa9tvDJFc/edit?usp=sharing",

    tandaTerimaSurat: "https://docs.google.com/spreadsheets/d/16kOOyOlqJrtsyBa7ceDV3zQqH10Blxxjoqi3OY9pUWI/edit?usp=sharing",

    rapat: "https://docs.google.com/spreadsheets/d/13UhFq-Un_uLMhvtE8aocBi2Vxx9WXLtq/edit?usp=sharing&ouid=105530727018417159438&rtpof=true&sd=true",

    toefl: "https://docs.google.com/spreadsheets/d/1E0FVCIlCF5djkYsiF6uWJGAfhtKYPzD5/edit?gid=2052119437#gid=2052119437"

};
