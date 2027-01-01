import{_ as z,u as R,m as p,p as j,$ as M,o as d,c,j as n,t as s,a1 as B,a6 as V,F as x,z as v,k as E,h as L}from"./framework.C_CDJ-OJ.js";import{r as D}from"./theme.CN-Npk4W.js";const A=D({"/examples/core/1.7.0/bridge/client.lua":"2aptmw3jBBh9J7DCc5Xowbtlg3p8lYbg","/examples/core/1.7.0/bridge/server.lua":"0Bx7_DYuAkh_nGBG-cY58lr2RG_iczqd","/examples/core/1.7.0/config.lua":"CinVyMw797P1rHQFVgtPcQaQFAqqee76","/examples/core/1.7.0/config/backpacks.lua":"Hti6GA8SfHrpXBfWpmxv4mWQsUrnmCxg","/examples/core/1.7.0/config/bunnyears.lua":"VHzydeOvWCd1awuzqMLHBfAruWx6XN_i","/examples/core/1.7.0/config/butterfly.lua":"TY_MN0aIsX6szi0cSZ2WW1j859pleoyI","/examples/core/1.7.0/config/catears.lua":"OQDFXxcqminzawg2vr6gFTmzzC02SwB_","/examples/core/1.7.0/config/dragons.lua":"-a_CoXkm_s0i8l2T3p6Z18IxQ_VIk6L-","/examples/core/1.7.0/config/dreamclouds.lua":"j_ZoalfKmW0AYyU0C9JYZG68J6SjM613","/examples/core/1.7.0/config/fairies.lua":"7Oq8ZQkA2J9wXZGrhMgNQBVARmDXSM1R","/examples/core/1.7.0/config/gifts.lua":"dLjwRE4iPe30bm6c20kEOh9FaogLn3Ad","/examples/core/1.7.0/config/jellyclips.lua":"XPv9aGgsGzSB6tUTfdgIdX8CUTkWIRDd","/examples/core/1.7.0/config/pastelhorns.lua":"oRXbRudv5m5krJpgkq0FIwMYB01YLB6U","/examples/core/1.7.0/config/positions.lua":"rh9EjjVop_8EfUrNhJ6WkpFAICvBXxWN","/examples/core/1.7.0/config/wings.lua":"Ng5PP1aUcjDyDV72gFMS2pjNi6woOhSf","/examples/core/1.7.0/modules/bunnyears/shared/catalog.lua":"fyTYa-dgn5Ypr4D4wsE9kMIk3YkJ3Uf7","/examples/core/1.7.0/modules/butterfly/shared/catalog.lua":"EOducvrN7ThILRAZIZTckjesUSsiKxr0","/examples/core/1.7.0/modules/catears/shared/catalog.lua":"UN8bTzzOi47iLm0KaClIn1u4y2F5AVPf","/examples/core/1.7.0/modules/dreamclouds/shared/catalog.lua":"znyinacLf1N585eWL2BeOBkAuNsYaxDX","/examples/core/1.7.0/modules/gifts/shared/catalog.lua":"LDQlFEeNap6oJkowYI49B2kN0Uqb_CzI","/examples/core/1.7.0/modules/gifts/shared/locale.lua":"CjfUBNErFDPYz25a_5j-MFNjF1dLuFzt","/examples/core/1.7.0/modules/jellyclips/shared/catalog.lua":"s5LXx400gxXSHw1_y76rYcTfE9vI82Hg","/examples/core/1.7.0/modules/pastelhorns/shared/catalog.lua":"u9nMJ0a5TZpBkpNit6I_oo9b2pMJzW11","/examples/core/1.7.0/modules/wings/shared/catalog.lua":"wb8G8vtz89vDxyDLjSyk5ssHtpR_Tf5t"}),f={"config/positions.lua":`-- E4 Studios | Posiciones / Prop placement
-- Sólo datos. Guardá y reiniciá el recurso. / Data only. Save and restart the resource.
-- x, y, z en metros, rx, ry, rz en grados. / Metres and degrees. 0.01 = 1 cm.
-- {} conserva el ajuste original. Cada campo se hereda en este orden, de menor a mayor prioridad.
-- {} keeps the original fit. Each field inherits from pack -> item -> ped.pack -> ped.item.
-- Ejemplo / Example    backpack_pinta = { x = 0.01, y = -0.02, rz = 2 },
-- Vuelo y regalos / Flight and gifts    X derecha/right, Y adelante/forward, Z arriba/up.
-- Mochilas y accesorios / Bags and headwear    ejes locales del hueso / local bone axes.
-- Mariposas / Butterflies    centro del recorrido / orbit centre.
-- body = 'male' or 'female'   Usar el corte de freemode para un ped compatible.
-- straps = 1 .. 5   Fina, remera, campera, chaleco, blindaje. Vacío = automático.
-- bone = ID   Anclaje directo. Las seis coordenadas pasan a ser absolutas en el hueso.
-- Direct bone mode uses absolute local coordinates. For bags, headwear, wings and gifts.
-- bone = false   Volver al ajuste automático / Return to automatic placement.
E4Positions = {
    packs = {
        jellyclips = {},
        velo = {},
        risco = {},
        cirro = {},
        basalto = {},
        liria = {},
        noctia = {},
        backpacks = {},
        butterfly = {},
        gifts = {},
        wings = {},
        rosewings = {},
        bunnyears = {},
        catears = {},
        dreamclouds = { rx = 180.0 },
        pastelhorns = {},
    },

    -- Cada clave es el nombre de spawn del ped o un hash numérico.
    -- Keys are ped spawn names or numeric model hashes.
    peds = {
        mp_m_freemode_01 = { packs = {}, items = {} },
        mp_f_freemode_01 = { packs = {}, items = {} },
        -- ['my_custom_ped'] = {
        --     packs = {
        --         velo = { z = 0.08 },
        --         liria = { z = 0.08 },
        --         backpacks = { body = "female", straps = 3, y = -0.015 },
        --         gifts = { z = 0.01 },
        --         catears = { x = 0.01 },
        --     },
        --     items = {
        --         e4d_velo_01 = { z = 0.03, rz = 2 },
        --         e4f_liria_01 = { z = 0.03, rz = 2 },
        --         backpack_pinta = { z = 0.03, rz = 2 },
        --         e4g_dueto_rubi = { z = 0.03, rz = 2 },
        --     },
        -- },
    },

    -- Cambiá sólo las filas que necesites. / Edit only the rows you need.
    items = {
        -- JELLYCLIPS (48)
        e4jc_01 = {},
        e4jc_02 = {},
        e4jc_03 = {},
        e4jc_04 = {},
        e4jc_05 = {},
        e4jc_06 = {},
        e4jc_07 = {},
        e4jc_08 = {},
        e4jc_09 = {},
        e4jc_10 = {},
        e4jc_11 = {},
        e4jc_12 = {},
        e4jc_13 = {},
        e4jc_14 = {},
        e4jc_15 = {},
        e4jc_16 = {},
        e4jc_17 = {},
        e4jc_18 = {},
        e4jc_19 = {},
        e4jc_20 = {},
        e4jc_21 = {},
        e4jc_22 = {},
        e4jc_23 = {},
        e4jc_24 = {},
        e4jc_25 = {},
        e4jc_26 = {},
        e4jc_27 = {},
        e4jc_28 = {},
        e4jc_29 = {},
        e4jc_30 = {},
        e4jc_31 = {},
        e4jc_32 = {},
        e4jc_33 = {},
        e4jc_34 = {},
        e4jc_35 = {},
        e4jc_36 = {},
        e4jc_37 = {},
        e4jc_38 = {},
        e4jc_39 = {},
        e4jc_40 = {},
        e4jc_41 = {},
        e4jc_42 = {},
        e4jc_43 = {},
        e4jc_44 = {},
        e4jc_45 = {},
        e4jc_46 = {},
        e4jc_47 = {},
        e4jc_48 = {},

        -- VELO (28)
        e4d_velo_01 = {},
        e4d_velo_02 = {},
        e4d_velo_03 = {},
        e4d_velo_04 = {},
        e4d_velo_05 = {},
        e4d_velo_06 = {},
        e4d_velo_07 = {},
        e4d_velo_08 = {},
        e4d_velo_09 = {},
        e4d_velo_10 = {},
        e4d_velo_11 = {},
        e4d_velo_12 = {},
        e4d_velo_13 = {},
        e4d_velo_14 = {},
        e4d_velo_15 = {},
        e4d_velo_16 = {},
        e4d_velo_17 = {},
        e4d_velo_18 = {},
        e4d_velo_19 = {},
        e4d_velo_20 = {},
        e4d_velo_21 = {},
        e4d_velo_22 = {},
        e4d_velo_23 = {},
        e4d_velo_24 = {},
        e4d_velo_25 = {},
        e4d_velo_26 = {},
        e4d_velo_27 = {},
        e4d_velo_28 = {},

        -- RISCO (28)
        e4d_risco_01 = {},
        e4d_risco_02 = {},
        e4d_risco_03 = {},
        e4d_risco_04 = {},
        e4d_risco_05 = {},
        e4d_risco_06 = {},
        e4d_risco_07 = {},
        e4d_risco_08 = {},
        e4d_risco_09 = {},
        e4d_risco_10 = {},
        e4d_risco_11 = {},
        e4d_risco_12 = {},
        e4d_risco_13 = {},
        e4d_risco_14 = {},
        e4d_risco_15 = {},
        e4d_risco_16 = {},
        e4d_risco_17 = {},
        e4d_risco_18 = {},
        e4d_risco_19 = {},
        e4d_risco_20 = {},
        e4d_risco_21 = {},
        e4d_risco_22 = {},
        e4d_risco_23 = {},
        e4d_risco_24 = {},
        e4d_risco_25 = {},
        e4d_risco_26 = {},
        e4d_risco_27 = {},
        e4d_risco_28 = {},

        -- CIRRO (28)
        e4d_cirro_01 = {},
        e4d_cirro_02 = {},
        e4d_cirro_03 = {},
        e4d_cirro_04 = {},
        e4d_cirro_05 = {},
        e4d_cirro_06 = {},
        e4d_cirro_07 = {},
        e4d_cirro_08 = {},
        e4d_cirro_09 = {},
        e4d_cirro_10 = {},
        e4d_cirro_11 = {},
        e4d_cirro_12 = {},
        e4d_cirro_13 = {},
        e4d_cirro_14 = {},
        e4d_cirro_15 = {},
        e4d_cirro_16 = {},
        e4d_cirro_17 = {},
        e4d_cirro_18 = {},
        e4d_cirro_19 = {},
        e4d_cirro_20 = {},
        e4d_cirro_21 = {},
        e4d_cirro_22 = {},
        e4d_cirro_23 = {},
        e4d_cirro_24 = {},
        e4d_cirro_25 = {},
        e4d_cirro_26 = {},
        e4d_cirro_27 = {},
        e4d_cirro_28 = {},

        -- BASALTO (28)
        e4d_basalto_01 = {},
        e4d_basalto_02 = {},
        e4d_basalto_03 = {},
        e4d_basalto_04 = {},
        e4d_basalto_05 = {},
        e4d_basalto_06 = {},
        e4d_basalto_07 = {},
        e4d_basalto_08 = {},
        e4d_basalto_09 = {},
        e4d_basalto_10 = {},
        e4d_basalto_11 = {},
        e4d_basalto_12 = {},
        e4d_basalto_13 = {},
        e4d_basalto_14 = {},
        e4d_basalto_15 = {},
        e4d_basalto_16 = {},
        e4d_basalto_17 = {},
        e4d_basalto_18 = {},
        e4d_basalto_19 = {},
        e4d_basalto_20 = {},
        e4d_basalto_21 = {},
        e4d_basalto_22 = {},
        e4d_basalto_23 = {},
        e4d_basalto_24 = {},
        e4d_basalto_25 = {},
        e4d_basalto_26 = {},
        e4d_basalto_27 = {},
        e4d_basalto_28 = {},

        -- LIRIA (28)
        e4f_liria_01 = {},
        e4f_liria_02 = {},
        e4f_liria_03 = {},
        e4f_liria_04 = {},
        e4f_liria_05 = {},
        e4f_liria_06 = {},
        e4f_liria_07 = {},
        e4f_liria_08 = {},
        e4f_liria_09 = {},
        e4f_liria_10 = {},
        e4f_liria_11 = {},
        e4f_liria_12 = {},
        e4f_liria_13 = {},
        e4f_liria_14 = {},
        e4f_liria_15 = {},
        e4f_liria_16 = {},
        e4f_liria_17 = {},
        e4f_liria_18 = {},
        e4f_liria_19 = {},
        e4f_liria_20 = {},
        e4f_liria_21 = {},
        e4f_liria_22 = {},
        e4f_liria_23 = {},
        e4f_liria_24 = {},
        e4f_liria_25 = {},
        e4f_liria_26 = {},
        e4f_liria_27 = {},
        e4f_liria_28 = {},

        -- NOCTIA (28)
        e4f_noctia_01 = {},
        e4f_noctia_02 = {},
        e4f_noctia_03 = {},
        e4f_noctia_04 = {},
        e4f_noctia_05 = {},
        e4f_noctia_06 = {},
        e4f_noctia_07 = {},
        e4f_noctia_08 = {},
        e4f_noctia_09 = {},
        e4f_noctia_10 = {},
        e4f_noctia_11 = {},
        e4f_noctia_12 = {},
        e4f_noctia_13 = {},
        e4f_noctia_14 = {},
        e4f_noctia_15 = {},
        e4f_noctia_16 = {},
        e4f_noctia_17 = {},
        e4f_noctia_18 = {},
        e4f_noctia_19 = {},
        e4f_noctia_20 = {},
        e4f_noctia_21 = {},
        e4f_noctia_22 = {},
        e4f_noctia_23 = {},
        e4f_noctia_24 = {},
        e4f_noctia_25 = {},
        e4f_noctia_26 = {},
        e4f_noctia_27 = {},
        e4f_noctia_28 = {},

        -- BACKPACKS (11)
        backpack_pinta = {},
        backpack_ruido = {},
        backpack_fuga = {},
        backpack_mordida = {},
        backpack_vela = {},
        backpack_truco = {},
        backpack_jade = {},
        backpack_nacar = {},
        backpack_risco = {},
        backpack_bombo = {},
        backpack_torre = {},

        -- BUTTERFLY (50)
        e4bf_01 = {},
        e4bf_02 = {},
        e4bf_03 = {},
        e4bf_04 = {},
        e4bf_05 = {},
        e4bf_06 = {},
        e4bf_07 = {},
        e4bf_08 = {},
        e4bf_09 = {},
        e4bf_10 = {},
        e4bf_11 = {},
        e4bf_12 = {},
        e4bf_13 = {},
        e4bf_14 = {},
        e4bf_15 = {},
        e4bf_16 = {},
        e4bf_17 = {},
        e4bf_18 = {},
        e4bf_19 = {},
        e4bf_20 = {},
        e4bf_21 = {},
        e4bf_22 = {},
        e4bf_23 = {},
        e4bf_24 = {},
        e4bf_25 = {},
        e4bf_26 = {},
        e4bf_27 = {},
        e4bf_28 = {},
        e4bf_29 = {},
        e4bf_30 = {},
        e4bf_31 = {},
        e4bf_32 = {},
        e4bf_33 = {},
        e4bf_34 = {},
        e4bf_35 = {},
        e4bf_36 = {},
        e4bf_37 = {},
        e4bf_38 = {},
        e4bf_39 = {},
        e4bf_40 = {},
        e4bf_41 = {},
        e4bf_42 = {},
        e4bf_43 = {},
        e4bf_44 = {},
        e4bf_45 = {},
        e4bf_46 = {},
        e4bf_47 = {},
        e4bf_48 = {},
        e4bf_49 = {},
        e4bf_50 = {},

        -- GIFTS (152)
        e4g_dueto_rubi = {},
        e4g_dueto_rosa = {},
        e4g_dueto_uva = {},
        e4g_dueto_azul = {},
        e4g_dueto_menta = {},
        e4g_dueto_sol = {},
        e4g_dueto_perla = {},
        e4g_dueto_noche = {},
        e4g_tesoro_rubi = {},
        e4g_tesoro_rosa = {},
        e4g_tesoro_uva = {},
        e4g_tesoro_azul = {},
        e4g_tesoro_menta = {},
        e4g_tesoro_sol = {},
        e4g_tesoro_perla = {},
        e4g_tesoro_noche = {},
        e4g_fiesta_rubi = {},
        e4g_fiesta_rosa = {},
        e4g_fiesta_uva = {},
        e4g_fiesta_azul = {},
        e4g_fiesta_menta = {},
        e4g_fiesta_sol = {},
        e4g_fiesta_perla = {},
        e4g_fiesta_noche = {},
        e4g_opera_rubi = {},
        e4g_opera_rosa = {},
        e4g_opera_uva = {},
        e4g_opera_azul = {},
        e4g_opera_menta = {},
        e4g_opera_sol = {},
        e4g_opera_perla = {},
        e4g_opera_noche = {},
        e4g_beso_rubi = {},
        e4g_beso_rosa = {},
        e4g_beso_uva = {},
        e4g_beso_azul = {},
        e4g_beso_menta = {},
        e4g_beso_sol = {},
        e4g_beso_perla = {},
        e4g_beso_noche = {},
        e4g_fondue_rubi = {},
        e4g_fondue_rosa = {},
        e4g_fondue_uva = {},
        e4g_fondue_azul = {},
        e4g_fondue_menta = {},
        e4g_fondue_sol = {},
        e4g_fondue_perla = {},
        e4g_fondue_noche = {},
        e4g_dulce_rubi = {},
        e4g_dulce_rosa = {},
        e4g_dulce_uva = {},
        e4g_dulce_azul = {},
        e4g_dulce_menta = {},
        e4g_dulce_sol = {},
        e4g_dulce_perla = {},
        e4g_dulce_noche = {},
        e4g_abrazo_rubi = {},
        e4g_abrazo_rosa = {},
        e4g_abrazo_uva = {},
        e4g_abrazo_azul = {},
        e4g_abrazo_menta = {},
        e4g_abrazo_sol = {},
        e4g_abrazo_perla = {},
        e4g_abrazo_noche = {},
        e4g_joya_rubi = {},
        e4g_joya_rosa = {},
        e4g_joya_uva = {},
        e4g_joya_azul = {},
        e4g_joya_menta = {},
        e4g_joya_sol = {},
        e4g_joya_perla = {},
        e4g_joya_noche = {},
        e4g_cita_rubi = {},
        e4g_cita_rosa = {},
        e4g_cita_uva = {},
        e4g_cita_azul = {},
        e4g_cita_menta = {},
        e4g_cita_sol = {},
        e4g_cita_perla = {},
        e4g_cita_noche = {},
        e4g_miel_rubi = {},
        e4g_miel_rosa = {},
        e4g_miel_uva = {},
        e4g_miel_azul = {},
        e4g_miel_menta = {},
        e4g_miel_sol = {},
        e4g_miel_perla = {},
        e4g_miel_noche = {},
        e4g_latido_rubi = {},
        e4g_latido_rosa = {},
        e4g_latido_uva = {},
        e4g_latido_azul = {},
        e4g_latido_menta = {},
        e4g_latido_sol = {},
        e4g_latido_perla = {},
        e4g_latido_noche = {},
        e4g_fresa_rubi = {},
        e4g_fresa_rosa = {},
        e4g_fresa_uva = {},
        e4g_fresa_azul = {},
        e4g_fresa_menta = {},
        e4g_fresa_sol = {},
        e4g_fresa_perla = {},
        e4g_fresa_noche = {},
        e4g_lazo_rubi = {},
        e4g_lazo_rosa = {},
        e4g_lazo_uva = {},
        e4g_lazo_azul = {},
        e4g_lazo_menta = {},
        e4g_lazo_sol = {},
        e4g_lazo_perla = {},
        e4g_lazo_noche = {},
        e4g_vuelo_rubi = {},
        e4g_vuelo_rosa = {},
        e4g_vuelo_uva = {},
        e4g_vuelo_azul = {},
        e4g_vuelo_menta = {},
        e4g_vuelo_sol = {},
        e4g_vuelo_perla = {},
        e4g_vuelo_noche = {},
        e4g_fortuna_rubi = {},
        e4g_fortuna_rosa = {},
        e4g_fortuna_uva = {},
        e4g_fortuna_azul = {},
        e4g_fortuna_menta = {},
        e4g_fortuna_sol = {},
        e4g_fortuna_perla = {},
        e4g_fortuna_noche = {},
        e4g_nido_rubi = {},
        e4g_nido_rosa = {},
        e4g_nido_uva = {},
        e4g_nido_azul = {},
        e4g_nido_menta = {},
        e4g_nido_sol = {},
        e4g_nido_perla = {},
        e4g_nido_noche = {},
        e4g_aurora_rubi = {},
        e4g_aurora_rosa = {},
        e4g_aurora_uva = {},
        e4g_aurora_azul = {},
        e4g_aurora_menta = {},
        e4g_aurora_sol = {},
        e4g_aurora_perla = {},
        e4g_aurora_noche = {},
        e4g_aire_rubi = {},
        e4g_aire_rosa = {},
        e4g_aire_uva = {},
        e4g_aire_azul = {},
        e4g_aire_menta = {},
        e4g_aire_sol = {},
        e4g_aire_perla = {},
        e4g_aire_noche = {},

        -- WINGS (12)
        e4_wings_01 = {},
        e4_wings_02 = {},
        e4_wings_03 = {},
        e4_wings_04 = {},
        e4_wings_05 = {},
        e4_wings_06 = {},
        e4_wings_07 = {},
        e4_wings_08 = {},
        e4_wings_09 = {},
        e4_wings_10 = {},
        e4_wings_11 = {},
        e4_wings_12 = {},
        e4rw_01 = {},
        e4rw_02 = {},
        e4rw_03 = {},
        e4rw_04 = {},
        e4rw_05 = {},
        e4rw_06 = {},
        e4rw_07 = {},
        e4rw_08 = {},
        e4rw_09 = {},
        e4rw_10 = {},
        e4rw_11 = {},
        e4rw_12 = {},
        -- BUNNYEARS (32)
        e4be_01 = {},
        e4be_02 = {},
        e4be_03 = {},
        e4be_04 = {},
        e4be_05 = {},
        e4be_06 = {},
        e4be_07 = {},
        e4be_08 = {},
        e4be_09 = {},
        e4be_10 = {},
        e4be_11 = {},
        e4be_12 = {},
        e4be_13 = {},
        e4be_14 = {},
        e4be_15 = {},
        e4be_16 = {},
        e4be_17 = {},
        e4be_18 = {},
        e4be_19 = {},
        e4be_20 = {},
        e4be_21 = {},
        e4be_22 = {},
        e4be_23 = {},
        e4be_24 = {},
        e4be_25 = {},
        e4be_26 = {},
        e4be_27 = {},
        e4be_28 = {},
        e4be_29 = {},
        e4be_30 = {},
        e4be_31 = {},
        e4be_32 = {},

        -- CATEARS (64)
        e4ce_01 = {},
        e4ce_02 = {},
        e4ce_03 = {},
        e4ce_04 = {},
        e4ce_05 = {},
        e4ce_06 = {},
        e4ce_07 = {},
        e4ce_08 = {},
        e4ce_09 = {},
        e4ce_10 = {},
        e4ce_11 = {},
        e4ce_12 = {},
        e4ce_13 = {},
        e4ce_14 = {},
        e4ce_15 = {},
        e4ce_16 = {},
        e4ce_17 = {},
        e4ce_18 = {},
        e4ce_19 = {},
        e4ce_20 = {},
        e4ce_21 = {},
        e4ce_22 = {},
        e4ce_23 = {},
        e4ce_24 = {},
        e4ce_25 = {},
        e4ce_26 = {},
        e4ce_27 = {},
        e4ce_28 = {},
        e4ce_29 = {},
        e4ce_30 = {},
        e4ce_31 = {},
        e4ce_32 = {},
        e4ce_33 = {},
        e4ce_34 = {},
        e4ce_35 = {},
        e4ce_36 = {},
        e4ce_37 = {},
        e4ce_38 = {},
        e4ce_39 = {},
        e4ce_40 = {},
        e4ce_41 = {},
        e4ce_42 = {},
        e4ce_43 = {},
        e4ce_44 = {},
        e4ce_45 = {},
        e4ce_46 = {},
        e4ce_47 = {},
        e4ce_48 = {},
        e4ce_49 = {},
        e4ce_50 = {},
        e4ce_51 = {},
        e4ce_52 = {},
        e4ce_53 = {},
        e4ce_54 = {},
        e4ce_55 = {},
        e4ce_56 = {},
        e4ce_57 = {},
        e4ce_58 = {},
        e4ce_59 = {},
        e4ce_60 = {},
        e4ce_61 = {},
        e4ce_62 = {},
        e4ce_63 = {},
        e4ce_64 = {},

        -- DREAMCLOUDS (48) | X up, Y forward, Z side.
        e4dc_01 = {},
        e4dc_02 = {},
        e4dc_03 = {},
        e4dc_04 = {},
        e4dc_05 = {},
        e4dc_06 = {},
        e4dc_07 = {},
        e4dc_08 = {},
        e4dc_09 = {},
        e4dc_10 = {},
        e4dc_11 = {},
        e4dc_12 = {},
        e4dc_13 = {},
        e4dc_14 = {},
        e4dc_15 = {},
        e4dc_16 = {},
        e4dc_17 = {},
        e4dc_18 = {},
        e4dc_19 = {},
        e4dc_20 = {},
        e4dc_21 = {},
        e4dc_22 = {},
        e4dc_23 = {},
        e4dc_24 = {},
        e4dc_25 = {},
        e4dc_26 = {},
        e4dc_27 = {},
        e4dc_28 = {},
        e4dc_29 = {},
        e4dc_30 = {},
        e4dc_31 = {},
        e4dc_32 = {},
        e4dc_33 = {},
        e4dc_34 = {},
        e4dc_35 = {},
        e4dc_36 = {},
        e4dc_37 = {},
        e4dc_38 = {},
        e4dc_39 = {},
        e4dc_40 = {},
        e4dc_41 = {},
        e4dc_42 = {},
        e4dc_43 = {},
        e4dc_44 = {},
        e4dc_45 = {},
        e4dc_46 = {},
        e4dc_47 = {},
        e4dc_48 = {},

        -- PASTELHORNS (48)
        e4ph_01 = {},
        e4ph_02 = {},
        e4ph_03 = {},
        e4ph_04 = {},
        e4ph_05 = {},
        e4ph_06 = {},
        e4ph_07 = {},
        e4ph_08 = {},
        e4ph_09 = {},
        e4ph_10 = {},
        e4ph_11 = {},
        e4ph_12 = {},
        e4ph_13 = {},
        e4ph_14 = {},
        e4ph_15 = {},
        e4ph_16 = {},
        e4ph_17 = {},
        e4ph_18 = {},
        e4ph_19 = {},
        e4ph_20 = {},
        e4ph_21 = {},
        e4ph_22 = {},
        e4ph_23 = {},
        e4ph_24 = {},
        e4ph_25 = {},
        e4ph_26 = {},
        e4ph_27 = {},
        e4ph_28 = {},
        e4ph_29 = {},
        e4ph_30 = {},
        e4ph_31 = {},
        e4ph_32 = {},
        e4ph_33 = {},
        e4ph_34 = {},
        e4ph_35 = {},
        e4ph_36 = {},
        e4ph_37 = {},
        e4ph_38 = {},
        e4ph_39 = {},
        e4ph_40 = {},
        e4ph_41 = {},
        e4ph_42 = {},
        e4ph_43 = {},
        e4ph_44 = {},
        e4ph_45 = {},
        e4ph_46 = {},
        e4ph_47 = {},
        e4ph_48 = {},
    },
}
`,"config.lua":`-- Prop offsets and custom peds / Ajustes para cada ped en config/positions.lua
-- E4 Core • shared defaults. Restart e4-core after editing.
-- auto prefers ox_inventory, then the active native QB or ESX inventory.
-- Qbox uses ox_inventory. Custom adapters live in bridge/server.lua.
-- Command-only testing requires BOTH framework='standalone' and inventory='none'.
E4Config = {
    modelLights = true,     -- Use model lights in packs declaring e4_model_lights. Old packs retain Lua lighting.
    framework = 'auto',      -- auto | qb | qbox | esx | standalone | custom | vrp
    inventory = 'auto',      -- auto | ox | qb | esx | none | custom | vrp
    customResource = '',     -- name of the server resource that owns the inventory
    locale = 'en',           -- es | en | pt
    standaloneAce = false,   -- optional ACE for standalone, e.g. 'e4.demo'
    requireAlive = true,     -- restrict new equips and gestures, keep equipped items on death
    -- Optional exceptions by exact item ID, in addition to the module rules.
    items = {
        -- e4d_velo_01 = { vip = true, ace = 'e4.velo' },
        -- e4f_liria_02 = { disabled = true },
    },
    packs = { -- auto-detect all installed packs. Set a specific key to false to disable it.
        jellyclips = true,
        velo = true, risco = true, cirro = true, basalto = true,
        liria = true, noctia = true, backpacks = true, butterfly = true, bunnyears = true, wings = true, rosewings = true, catears = true, dreamclouds = true, pastelhorns = true, gifts = true,
    },
    exclusiveHeadgear = true, -- Switch between Cat Ears, Jelly Clips, Pastel Horns and Bunny Ears
    -- One wheel for equipped products. M, K and B remain in the product configs.
    animationWheel = {
        command = 'e4anim', key = 'F6',  -- false disables the corresponding shortcut
        giftMs = 5000,                   -- manual gift motion window, in milliseconds
        groups = { jellyclips=true, butterfly=true, bunnyears=true, wings=true, catears=true, dreamclouds=true, pastelhorns=true, gifts=true },
    },
    modules = {},            -- individual settings in config/*.lua
}
`,"config/dragons.lua":`-- Dragons | inherits framework, inventory, locale and standaloneAce from config.lua.
E4Config.modules.dragons = {

    IsVIP = false,
    vip = {
        provider = 'ace',    -- ace | custom | both
        ace = 'e4dragons.vip',
    },

    command = 'dragon',
    stowCommand = 'guardardragon',

    wheel = {
        enabled = true,
        key = 'M',
        command = 'ruedadragon',
        gallery = 'dragones',
        backpack = true,     -- Acceso a Chibi Crew si está disponible.
    },

    messages = {},           -- Textos opcionales. Ver bridge/client.lua.
}
`,"config/fairies.lua":`-- Fairies | inherits framework, inventory, locale and standaloneAce from config.lua.
E4Config.modules.fairies = {

    IsVIP = false,
    vip = {
        provider = 'ace',    -- ace | custom | both
        ace = 'e4fairies.vip',
    },

    command = 'hada',
    stowCommand = 'guardarhada',

    wheel = {
        enabled = true,
        key = 'K',
        command = 'ruedahada',
        gallery = 'hadas',
        backpack = true,     -- Acceso a Chibi Crew si está disponible.
    },

    messages = {},           -- Textos opcionales. Ver bridge/client.lua.
}
`,"config/backpacks.lua":`-- Backpacks | inherits framework, inventory, locale and standaloneAce from config.lua.
E4Config.modules.backpacks = {

    IsVIP = false,
    vip = {
        provider = 'ace',    -- ace | custom | both
        ace = 'e4backpacks.vip',
    },

    command = 'mochila',     -- Standalone only
    stowCommand = 'guardarmochila',
    wheel = {
        enabled = true,
        key = 'B',
        command = 'ruedamochila',
        gallery = 'backpacks', -- false disables the fitting room
    },
    -- 'native' plays the full walking, running and riding loops with engine interpolation.
    -- 'dynamic' adds the original scripted acceleration response to those loops.
    motion = 'native',
    strapsCommand = 'tiras', -- false leaves automatic sizing only
    gizmo = 'object_gizmo',  -- Optional fitting tool
    messages = {},           -- Overrides, see bridge/client.lua
}
`,"config/butterfly.lua":`-- Butterfly | inherits framework, inventory, locale and standaloneAce from config.lua.
E4Config.modules.butterfly = {

    command = 'butterfly',         -- /butterfly 1 ... /butterfly 50
    stowCommand = 'guardarbutterfly',
    IsVIP = false,
    vip = { provider = 'ace', ace = 'e4butterfly.vip' }, -- ace | custom | both
    recheckMs = 3000,              -- Propiedad del ítem. Solo con auras activas.
    cooldownMs = 400,

    distance = 26.0,               -- Distancia para ver a otros jugadores, en metros.
    maxOthers = 8,                 -- La propia se reserva aparte. Cero permite solo la propia.
    reviewMs = 450,                -- Revisión de distancia, personaje y anclaje.
    height = 0.0,                  -- Desplazamiento vertical común en metros.
    vehicle = 'follow',            -- follow | roof | hide. En moto, follow y roof siguen al piloto.
    seatedHeight = 0.16,           -- Corrección vertical al sentarse.
    hideFirstPerson = false,       -- Afecta solo al jugador local.
    reportErrors = true,           -- Errores de carga en F8.
}
`,"config/bunnyears.lua":`-- Bunny Ears | config.lua controla idioma, inventario y framework.
E4Config.modules.bunnyears = {
    command = 'orejas',       -- Solo standalone y demo
    stowCommand = 'guardarorejas',
    IsVIP = false,
    vip = { provider = 'ace', ace = 'e4bunnyears.vip' },
    recheckMs = 3500,
    cooldownMs = 350,
    distance = 24.0,          -- Radio para los demás jugadores, en metros
    maxOthers = 8,            -- La persona local va aparte
    reviewMs = 350,           -- El juego mueve las orejas entre revisiones
    hideFirstPerson = true,
    hideWithHat = false,      -- Oculta el accesorio si hay una gorra o casco en prop 0
    reportErrors = true,

    -- SKEL_Head en metros. Los peinados son índices del componente 2.
    -- Ejemplo para levantar 1 cm un peinado concreto    hair = { [12] = 0.010 }
    fit = {
        male   = { up = 0.177, forward = 0.002, side = 0.0, hair = {} },
        female = { up = 0.177, forward = 0.002, side = 0.0, hair = {} },
        other  = { up = 0.177, forward = 0.002, side = 0.0, hair = {} },
    },
}
`,"config/wings.lua":`-- Editable settings shared by all clients. Bone axes, metres and degrees.
E4Config.modules.wings = {
    command = 'wings', -- Standalone only
    stowCommand = 'stowwings',
    IsVIP = false, vip = { provider = 'ace', ace = 'e4.wings.vip' },
    recheckMs = 3500, cooldownMs = 350,
    distance = 24.0, maxOthers = 8, reviewMs = 175,
    exclusiveBack = true, -- Stow the other E4 back item when switching to or from backpacks.
    hideFirstPerson = true, hideClosedCabin = false,
    reportErrors = true,
    vestDepth = 0.035, -- Automatic rear clearance for freemode component 9. Set to zero to disable.
    fit = {
        male   = { x = 0.215063, y = -0.125649, z = 0.0, rx = 0.0, ry = 90.0, rz = 1.8 },
        female = { x = 0.214105, y = -0.075701, z = 0.0, rx = 0.0, ry = 90.0, rz = 2.2 },
        other  = { x = 0.215063, y = -0.125649, z = 0.0, rx = 0.0, ry = 90.0, rz = 1.8 },
    },
}
`,"config/catears.lua":`-- E4 Cat Ears
-- Head-bone offsets in metres. Use hair[drawable] for additive adjustments.
E4Config.modules.catears = {
    command = 'catears',
    stowCommand = 'stowcats',
    IsVIP = false,
    vip = { provider = 'ace', ace = 'e4catears.vip' },
    recheckMs = 3500,
    cooldownMs = 350,
    distance = 24.0,
    maxOthers = 8,
    reviewMs = 350,
    hideFirstPerson = true,
    hideWithHat = false,
    reportErrors = true,
    fit = {
        male   = { up = 0.158, forward = 0.002, side = 0.0, hair = { [0] = -.004, [1] = -.002 } },
        female = { up = 0.159, forward = 0.002, side = 0.0, hair = { [0] = -.003 } },
        other  = { up = 0.158, forward = 0.002, side = 0.0, hair = {} },
    },
}
`,"config/jellyclips.lua":`-- E4 Jelly Clips
-- Head-bone offsets in metres. Use hair[drawable] for additive adjustments.
E4Config.modules.jellyclips = {
    command = 'jellyclips',
    stowCommand = 'stowclips',
    IsVIP = false,
    vip = { provider = 'ace', ace = 'e4jellyclips.vip' },
    recheckMs = 3500,
    cooldownMs = 350,
    distance = 24.0,
    maxOthers = 8,
    reviewMs = 350,
    hideFirstPerson = true,
    hideWithHat = false,
    reportErrors = true,
    fit = {
        male   = { up = 0.158, forward = 0.002, side = 0.0, hair = { [0] = -.004, [1] = -.002 } },
        female = { up = 0.159, forward = 0.002, side = 0.0, hair = { [0] = -.003 } },
        other  = { up = 0.158, forward = 0.002, side = 0.0, hair = {} },
    },
}
`,"config/dreamclouds.lua":`-- E4 Dream Clouds 1.1.0 • SKEL_Head. Distances in metres.
-- X = up, Y = forward, Z = side. Each hair[drawable] adds to X.
-- Use config/positions.lua for additional per-ped or per-item corrections.
E4Config.modules.dreamclouds = {
    command = 'dreamclouds', -- only in standalone mode
    stowCommand = 'stowclouds',
    IsVIP = false,
    vip = { provider = 'ace', ace = 'e4dreamclouds.vip' },
    recheckMs = 3500,
    cooldownMs = 350,
    distance = 24.0,
    maxOthers = 8,
    reviewMs = 350,
    hideFirstPerson = true,
    hideWithHat = false,
    reportErrors = true,
    fit = {
        male   = { up = 0.255, forward = 0.0, side = 0.0, hair = {} },
        female = { up = 0.255, forward = 0.0, side = 0.0, hair = {} },
        other  = { up = 0.255, forward = 0.0, side = 0.0, hair = {} },
    },
}
`,"config/pastelhorns.lua":`-- E4 Pastel Horns
-- Head-bone offsets in metres. Use hair[drawable] for additive adjustments.
E4Config.modules.pastelhorns = {
    command = 'pastelhorns',
    stowCommand = 'stowhorns',
    IsVIP = false,
    vip = { provider = 'ace', ace = 'e4pastelhorns.vip' },
    recheckMs = 3500,
    cooldownMs = 350,
    distance = 24.0,
    maxOthers = 8,
    reviewMs = 350,
    hideFirstPerson = true,
    hideWithHat = false,
    reportErrors = true,
    fit = {
        male   = { up = 0.158, forward = 0.002, side = 0.0, hair = { [0] = -.004, [1] = -.002 } },
        female = { up = 0.159, forward = 0.002, side = 0.0, hair = { [0] = -.003 } },
        other  = { up = 0.158, forward = 0.002, side = 0.0, hair = {} },
    },
}
`,"config/gifts.lua":`-- Gifts | inherits framework, inventory, locale and standaloneAce from config.lua.
E4Config.modules.gifts = {
    IsVIP = false,
    vip = {provider='ace',ace='e4gifts.vip'},
    command = 'regalos',
    stowCommand = 'guardarregalo',
    clearKey = 'X',
    fitCommand = false,           -- 'ajusteregalo' to preview adjustments locally
    allowCatalog = true,          -- inventory modes only list items the player owns
    cooldown = 450,               -- ms between changes
    maxRange = 32.0,
    detailRange = 10.0,        -- wearer always uses the HD pair, in metres for spectators
    recheck = 2500,               -- ms between inventory checks while holding
    modelTimeout = 8000,
    motion = true,
    wind = {
        enabled = true, fullSpeed = 8.5, response = 5.2,
        inertia = 0.82,  -- 0 disables acceleration, braking and turning, preserving wind
        damping = 0.68,  -- spring damping ratio, 0.4 (soft) to 0.95 (firm)
        -- Pivot (metres) and maximum tilt (degrees). Independent of hand fit.
        profiles = {
            dueto={0,0,.10,1.05}, tesoro={0,0,.12,1.14}, fiesta={.2623,-.08772,.11868,2.28},
            opera={0,0,.09,.94}, beso={0,0,.095,.89}, fondue={0,0,.115,.67},
            dulce={0,0,.11,.74}, abrazo={0,0,0,0}, joya={0,0,.09,.88},
            cita={0,0,.144,1.28}, latido={0,0,.149,1.35}, nido={0,0,.108,1.41},
            aurora={0,0,.11,1.65}, fresa={0,0,.086,1.02}, lazo={0,0,.148,1.38},
            fortuna={0,0,.116,2.24}, vuelo={.252,-.069,.145,2.65},
            aire={0,0,.116,3.50}, miel={0,0,.136,0}
        }
    },
    glow = { enabled = true, start = 19, finish = 6, distance = 6.0, strength = 0.26, tint = 0.09 },
    theme = { brand = 'E4Studios', title = 'Maison', accent = '#aa3045', logo = 'monogram.svg' },
    disabled = {},                -- e.g. { e4g_miel_rubi=true, e4g_aire_sol=true }
    poses = {
        box  = { dict='anim@heists@box_carry@', clip='idle', grip='both', offset={0.0,0.045,0.012}, rotation={-5.0,0.0,0.0} },
        hug  = { dict='anim@heists@box_carry@', clip='idle', grip='both', offset={0.0,0.142,-0.064}, rotation={1.0,0.0,0.0} },
        stem = { dict='amb@world_human_drinking@coffee@male@base', clip='base', grip='right', offset={0,0,0}, rotation={22.0,-17.0,0.0}, gripDepth={fondue=.041,tesoro=.052,fresa=.041,fortuna=.052} },
        air  = { dict='amb@world_human_drinking@coffee@male@base', clip='base', grip='right', offset={0.0,0.0,0.014}, rotation={0.0,2.0,0.0} }
    },
    fit = {
        dueto = {male={0,0,0},female={0,.012,-.008}},
        tesoro = {male={0,0,0},female={0,0,0}},
        fiesta = {male={0,-.019,.008},female={0,-.007,0}},
        opera = {male={0,.002,-.006},female={0,.01,-.012}},
        beso = {male={0,.012,0},female={0,.024,-.008}},
        fondue = {male={0,0,0},female={0,0,0}},
        dulce = {male={0,0,-.005},female={0,.012,-.011}},
        abrazo = {male={0,0,0},female={0,.012,-.008}},
        joya = {male={0,-.014,-.005},female={0,-.006,-.011}},
        default = {male={0,0,0},female={0,0.012,-0.008}},
        vuelo = {male={0,-0.019,0.008},female={0,-0.007,0}},
        aurora = {male={0,0.002,-0.006},female={0,0.01,-0.012}},
        lazo = {male={0,-0.014,-0.005},female={0,-0.006,-0.011}},
        cita = {male={0,0,-0.005},female={0,0.012,-0.011}},
        latido = {male={0,0.012,0},female={0,0.024,-0.008}},
        aire = {male={0,0,0},female={0,0,0}},
        fresa = {male={0,0,0},female={0,0,0}},
        fortuna = {male={0,0,0},female={0,0,0}}
    }
}
`,"bridge/client.lua":`-- Local UI hooks. All decisions about item ownership and permissions stay on the server.
E4Client = {}
function E4Client.IsDead(ped, group)
    return IsEntityDead(ped) or LocalPlayer.state.isDead == true
end
function E4Client.isLive(ped, group)
    return DoesEntityExist(ped) and LocalPlayer.state.isLoggedIn ~= false
        and E4Client.IsDead(ped,group) == false
end
function E4Client.canOpenWheel(group, catalogue)
    return not LocalPlayer.state.invBusy
end
function E4Client.notify(group, message, key)
    -- Return true to suppress the built-in notification after showing your own.
    return false
end
function E4Client.onChange(group, item, label)
    -- Local UI only. item and label are false after stowing.
end
`,"bridge/server.lua":`-- Editable server API. Never trust ownership, VIP or a player ID sent by a client.
-- group = dragons / fairies / backpacks / butterfly / bunnyears / catears / pastelhorns / gifts. item is the inventory ID.
E4Server = {}
function E4Server.IsDead(src, group, item)
    local state = Player(src).state
    if state.isDead == true or state.dead == true or state.inLaststand == true then return true end
    local ped = GetPlayerPed(src)
    return ped ~= 0 and DoesEntityExist(ped) and GetEntityHealth(ped) <= 0
end

function E4Server.isLive(src, group, item)
    -- Replace with your own character readiness test if necessary.
    return GetPlayerName(src) ~= nil and GetPlayerPed(src) ~= 0 and Player(src).state.isLoggedIn ~= false
        and E4Server.IsDead(src, group, item) == false
end

function E4Server.isVip(src, group, item)
    -- Called with vip.provider = 'custom' or 'both'. Return true only after validation.
    return false
end

function E4Server.canUse(src, group, item)
    -- Optional job, zone or account restrictions. Also called on ownership rechecks.
    return true
end

function E4Server.canPlay(src, group, gesture, item)
    return true
end

function E4Server.onChange(src, group, current, previous, reason)
    -- Confirmed transition. An empty slot is false. Add your own effects here.
    -- Example: if group == 'backpacks' then ... end
end

-- For any inventory with its own API, select inventory='custom' and set customResource.
-- Bind only server callbacks. Never store a net event from an untrusted client as onUse.
function E4Server.registerItem(item, onUse, group)
    -- Example: exports[E4Config.customResource]:RegisterUsableItem(item, onUse)
    return false   -- return true once registered
end
function E4Server.hasItem(src, item, group)
    -- Example: return exports[E4Config.customResource]:GetItemCount(src, item) > 0
    return false
end
function E4Server.snapshot(src, group)
    -- Optional fast path for the Gifts menu. Return { [item] = true } or nil.
    return nil
end
`,"modules/butterfly/shared/catalog.lua":`E4.module('butterfly',function(_ENV)
-- El orden coincide con e4bf_01 ... e4bf_50. Podés editar id y label.
-- Si cambiás un id, usá el mismo nombre en tu inventario.
ButterflyCatalog = {
    { id = 'e4bf_01', label = 'Ámbar Real', ms = 11000 },
    { id = 'e4bf_02', label = 'Granadina', ms = 12100 },
    { id = 'e4bf_03', label = 'Albaricoque', ms = 10333 },
    { id = 'e4bf_04', label = 'Sol de Cobre', ms = 13000 },
    { id = 'e4bf_05', label = 'Girasol', ms = 11633 },
    { id = 'e4bf_06', label = 'Azul Eléctrico', ms = 11333 },
    { id = 'e4bf_07', label = 'Arrecife', ms = 12733 },
    { id = 'e4bf_08', label = 'Ultramar', ms = 10800 },
    { id = 'e4bf_09', label = 'Laguna', ms = 12500 },
    { id = 'e4bf_10', label = 'Tinta Índigo', ms = 13467 },
    { id = 'e4bf_11', label = 'Lima Silvestre', ms = 11733 },
    { id = 'e4bf_12', label = 'Esmeralda', ms = 13167 },
    { id = 'e4bf_13', label = 'Menta Polar', ms = 10967 },
    { id = 'e4bf_14', label = 'Bambú', ms = 12567 },
    { id = 'e4bf_15', label = 'Pavo Real', ms = 12833 },
    { id = 'e4bf_16', label = 'Rosa Boreal', ms = 11933 },
    { id = 'e4bf_17', label = 'Violeta', ms = 12867 },
    { id = 'e4bf_18', label = 'Frambuesa', ms = 11833 },
    { id = 'e4bf_19', label = 'Lavanda', ms = 13400 },
    { id = 'e4bf_20', label = 'Neblina', ms = 12200 },
    { id = 'e4bf_21', label = 'Luna Nueva', ms = 13300 },
    { id = 'e4bf_22', label = 'Luz de Luna', ms = 12000 },
    { id = 'e4bf_23', label = 'Sauce', ms = 14100 },
    { id = 'e4bf_24', label = 'Hielo Rosa', ms = 12500 },
    { id = 'e4bf_25', label = 'Sueño Astral', ms = 14233 },
    { id = 'e4bf_26', label = 'Catedral', ms = 12300 },
    { id = 'e4bf_27', label = 'Zafiro y Oro', ms = 14033 },
    { id = 'e4bf_28', label = 'Rubí', ms = 11233 },
    { id = 'e4bf_29', label = 'Amazonia', ms = 12033 },
    { id = 'e4bf_30', label = 'Confeti', ms = 12000 },
    { id = 'e4bf_31', label = 'Sakura', ms = 13000 },
    { id = 'e4bf_32', label = 'Hortensia', ms = 13767 },
    { id = 'e4bf_33', label = 'Dalia', ms = 11833 },
    { id = 'e4bf_34', label = 'Loto', ms = 14967 },
    { id = 'e4bf_35', label = 'Flor de Fuego', ms = 11467 },
    { id = 'e4bf_36', label = 'Obsidiana', ms = 11767 },
    { id = 'e4bf_37', label = 'Carmesí', ms = 11500 },
    { id = 'e4bf_38', label = 'Medianoche', ms = 14167 },
    { id = 'e4bf_39', label = 'Oro Negro', ms = 13167 },
    { id = 'e4bf_40', label = 'Fantasía', ms = 12033 },
    { id = 'e4bf_41', label = 'Perla', ms = 14000 },
    { id = 'e4bf_42', label = 'Espuma', ms = 12933 },
    { id = 'e4bf_43', label = 'Champán', ms = 13633 },
    { id = 'e4bf_44', label = 'Ópalo', ms = 11933 },
    { id = 'e4bf_45', label = 'Algodón', ms = 11533 },
    { id = 'e4bf_46', label = 'Polvo de Estrellas', ms = 13300 },
    { id = 'e4bf_47', label = 'Andrómeda', ms = 12033 },
    { id = 'e4bf_48', label = 'Cometa', ms = 10800 },
    { id = 'e4bf_49', label = 'Supernova', ms = 11800 },
    { id = 'e4bf_50', label = 'Prisma', ms = 13167 },
}
end)
`,"modules/bunnyears/shared/catalog.lua":`E4.module('bunnyears',function(_ENV)
-- Podés editar el ID y el nombre. El orden de las filas determina el modelo.
BunnyEarsCatalog = {
    { id = 'e4be_01', label = 'Dulce · Algodón' },
    { id = 'e4be_02', label = 'Dulce · Lavanda' },
    { id = 'e4be_03', label = 'Dulce · Menta' },
    { id = 'e4be_04', label = 'Dulce · Cielo' },
    { id = 'e4be_05', label = 'Dulce · Durazno' },
    { id = 'e4be_06', label = 'Dulce · Vainilla' },
    { id = 'e4be_07', label = 'Dulce · Pétalo' },
    { id = 'e4be_08', label = 'Dulce · Aurora' },
    { id = 'e4be_09', label = 'Brisa · Algodón' },
    { id = 'e4be_10', label = 'Brisa · Lavanda' },
    { id = 'e4be_11', label = 'Brisa · Menta' },
    { id = 'e4be_12', label = 'Brisa · Cielo' },
    { id = 'e4be_13', label = 'Brisa · Durazno' },
    { id = 'e4be_14', label = 'Brisa · Vainilla' },
    { id = 'e4be_15', label = 'Brisa · Pétalo' },
    { id = 'e4be_16', label = 'Brisa · Aurora' },
    { id = 'e4be_17', label = 'Mochi · Algodón' },
    { id = 'e4be_18', label = 'Mochi · Lavanda' },
    { id = 'e4be_19', label = 'Mochi · Menta' },
    { id = 'e4be_20', label = 'Mochi · Cielo' },
    { id = 'e4be_21', label = 'Mochi · Durazno' },
    { id = 'e4be_22', label = 'Mochi · Vainilla' },
    { id = 'e4be_23', label = 'Mochi · Pétalo' },
    { id = 'e4be_24', label = 'Mochi · Aurora' },
    { id = 'e4be_25', label = 'Siesta · Algodón' },
    { id = 'e4be_26', label = 'Siesta · Lavanda' },
    { id = 'e4be_27', label = 'Siesta · Menta' },
    { id = 'e4be_28', label = 'Siesta · Cielo' },
    { id = 'e4be_29', label = 'Siesta · Durazno' },
    { id = 'e4be_30', label = 'Siesta · Vainilla' },
    { id = 'e4be_31', label = 'Siesta · Pétalo' },
    { id = 'e4be_32', label = 'Siesta · Aurora' },
}
end)
`,"modules/wings/shared/catalog.lua":`-- Two independent packs, one shared back slot.
assert(#E4.packs.wings==1 and E4.packs.wings[1]=='wings')
E4.packs.wings[2]='rosewings'
E4.module('wings',function(_ENV)
-- Row order maps the inventory IDs to the corresponding streamed models.
local classic = {
    { id = 'e4_wings_01', label = 'Auric Plumes' },
    { id = 'e4_wings_02', label = 'Glacier Plumes' },
    { id = 'e4_wings_03', label = 'Rose Plumes' },
    { id = 'e4_wings_04', label = 'Crimson Veil' },
    { id = 'e4_wings_05', label = 'Violet Veil' },
    { id = 'e4_wings_06', label = 'Emerald Veil' },
    { id = 'e4_wings_07', label = 'Arctic Prism' },
    { id = 'e4_wings_08', label = 'Sunset Prism' },
    { id = 'e4_wings_09', label = 'Opal Prism' },
    { id = 'e4_wings_10', label = 'Sakura Bloom' },
    { id = 'e4_wings_11', label = 'Honey Bloom' },
    { id = 'e4_wings_12', label = 'Midnight Bloom' },
}
local rose = {
    { id = 'e4rw_01', label = 'Celestial Rose' },
    { id = 'e4rw_02', label = 'Moon Pearl' },
    { id = 'e4rw_03', label = 'Honey Gold' },
    { id = 'e4rw_04', label = 'Coral Orange' },
    { id = 'e4rw_05', label = 'Berry Red' },
    { id = 'e4rw_06', label = 'Amethyst' },
    { id = 'e4rw_07', label = 'Midnight Orchid' },
    { id = 'e4rw_08', label = 'Royal Frost' },
    { id = 'e4rw_09', label = 'Lagoon' },
    { id = 'e4rw_10', label = 'Jade Bloom' },
    { id = 'e4rw_11', label = 'Cotton Candy' },
    { id = 'e4rw_12', label = 'Black Opal' },
}
WingsCatalog = {}
for _,key in ipairs(Installed) do
    local floral = key=='rosewings'
    local set = floral and rose or classic
    assert(#set==12, 'Expected 12 variants per wing pack')
    for i,row in ipairs(set) do
        row.species = key
        row.fxIndex = floral and 12+i or i
        row.model = floral and ('e4rw_%02d'):format(i) or ('e4wg_%02d'):format(i)
        row.dict = floral and 'e4rw_motion' or 'e4wg_motion'
        WingsCatalog[#WingsCatalog+1] = row
    end
end
end)
`,"modules/catears/shared/catalog.lua":`E4.module('catears',function(_ENV)
-- Keep the row order. Only edit item IDs and labels.
CatEarsCatalog = {
    { id = 'e4ce_01', label = 'Velvet · Rose' },
    { id = 'e4ce_02', label = 'Velvet · Lilac' },
    { id = 'e4ce_03', label = 'Velvet · Mint' },
    { id = 'e4ce_04', label = 'Velvet · Sky' },
    { id = 'e4ce_05', label = 'Velvet · Peach' },
    { id = 'e4ce_06', label = 'Velvet · Vanilla' },
    { id = 'e4ce_07', label = 'Velvet · Sorbet' },
    { id = 'e4ce_08', label = 'Velvet · Aurora' },
    { id = 'e4ce_09', label = 'Point · Rose' },
    { id = 'e4ce_10', label = 'Point · Lilac' },
    { id = 'e4ce_11', label = 'Point · Mint' },
    { id = 'e4ce_12', label = 'Point · Sky' },
    { id = 'e4ce_13', label = 'Point · Peach' },
    { id = 'e4ce_14', label = 'Point · Vanilla' },
    { id = 'e4ce_15', label = 'Point · Sorbet' },
    { id = 'e4ce_16', label = 'Point · Aurora' },
    { id = 'e4ce_17', label = 'Moonbell · Rose' },
    { id = 'e4ce_18', label = 'Moonbell · Lilac' },
    { id = 'e4ce_19', label = 'Moonbell · Mint' },
    { id = 'e4ce_20', label = 'Moonbell · Sky' },
    { id = 'e4ce_21', label = 'Moonbell · Peach' },
    { id = 'e4ce_22', label = 'Moonbell · Vanilla' },
    { id = 'e4ce_23', label = 'Moonbell · Sorbet' },
    { id = 'e4ce_24', label = 'Moonbell · Aurora' },
    { id = 'e4ce_25', label = 'Cherry · Rose' },
    { id = 'e4ce_26', label = 'Cherry · Lilac' },
    { id = 'e4ce_27', label = 'Cherry · Mint' },
    { id = 'e4ce_28', label = 'Cherry · Sky' },
    { id = 'e4ce_29', label = 'Cherry · Peach' },
    { id = 'e4ce_30', label = 'Cherry · Vanilla' },
    { id = 'e4ce_31', label = 'Cherry · Sorbet' },
    { id = 'e4ce_32', label = 'Cherry · Aurora' },
    { id = 'e4ce_33', label = 'Stardust · Rose' },
    { id = 'e4ce_34', label = 'Stardust · Lilac' },
    { id = 'e4ce_35', label = 'Stardust · Mint' },
    { id = 'e4ce_36', label = 'Stardust · Sky' },
    { id = 'e4ce_37', label = 'Stardust · Peach' },
    { id = 'e4ce_38', label = 'Stardust · Vanilla' },
    { id = 'e4ce_39', label = 'Stardust · Sorbet' },
    { id = 'e4ce_40', label = 'Stardust · Aurora' },
    { id = 'e4ce_41', label = 'Midnight · Rose' },
    { id = 'e4ce_42', label = 'Midnight · Lilac' },
    { id = 'e4ce_43', label = 'Midnight · Mint' },
    { id = 'e4ce_44', label = 'Midnight · Sky' },
    { id = 'e4ce_45', label = 'Midnight · Peach' },
    { id = 'e4ce_46', label = 'Midnight · Vanilla' },
    { id = 'e4ce_47', label = 'Midnight · Sorbet' },
    { id = 'e4ce_48', label = 'Midnight · Aurora' },
    { id = 'e4ce_49', label = 'Feather · Rose' },
    { id = 'e4ce_50', label = 'Feather · Lilac' },
    { id = 'e4ce_51', label = 'Feather · Mint' },
    { id = 'e4ce_52', label = 'Feather · Sky' },
    { id = 'e4ce_53', label = 'Feather · Peach' },
    { id = 'e4ce_54', label = 'Feather · Vanilla' },
    { id = 'e4ce_55', label = 'Feather · Sorbet' },
    { id = 'e4ce_56', label = 'Feather · Aurora' },
    { id = 'e4ce_57', label = 'Pixel · Rose' },
    { id = 'e4ce_58', label = 'Pixel · Lilac' },
    { id = 'e4ce_59', label = 'Pixel · Mint' },
    { id = 'e4ce_60', label = 'Pixel · Sky' },
    { id = 'e4ce_61', label = 'Pixel · Peach' },
    { id = 'e4ce_62', label = 'Pixel · Vanilla' },
    { id = 'e4ce_63', label = 'Pixel · Sorbet' },
    { id = 'e4ce_64', label = 'Pixel · Aurora' },
}
end)
`,"modules/jellyclips/shared/catalog.lua":`E4.module('jellyclips',function(_ENV)
-- Keep the row order. Only edit item IDs and labels.
JellyClipsCatalog = {
    { id = 'e4jc_01', label = 'Pearl · Rose' },
    { id = 'e4jc_02', label = 'Pearl · Lilac' },
    { id = 'e4jc_03', label = 'Pearl · Mint' },
    { id = 'e4jc_04', label = 'Pearl · Sky' },
    { id = 'e4jc_05', label = 'Pearl · Peach' },
    { id = 'e4jc_06', label = 'Pearl · Honey' },
    { id = 'e4jc_07', label = 'Pearl · Orchid' },
    { id = 'e4jc_08', label = 'Pearl · Lagoon' },
    { id = 'e4jc_09', label = 'Pearl · Sakura' },
    { id = 'e4jc_10', label = 'Pearl · Glacier' },
    { id = 'e4jc_11', label = 'Pearl · Sorbet' },
    { id = 'e4jc_12', label = 'Pearl · Twilight' },
    { id = 'e4jc_13', label = 'Bloom · Rose' },
    { id = 'e4jc_14', label = 'Bloom · Lilac' },
    { id = 'e4jc_15', label = 'Bloom · Mint' },
    { id = 'e4jc_16', label = 'Bloom · Sky' },
    { id = 'e4jc_17', label = 'Bloom · Peach' },
    { id = 'e4jc_18', label = 'Bloom · Honey' },
    { id = 'e4jc_19', label = 'Bloom · Orchid' },
    { id = 'e4jc_20', label = 'Bloom · Lagoon' },
    { id = 'e4jc_21', label = 'Bloom · Sakura' },
    { id = 'e4jc_22', label = 'Bloom · Glacier' },
    { id = 'e4jc_23', label = 'Bloom · Sorbet' },
    { id = 'e4jc_24', label = 'Bloom · Twilight' },
    { id = 'e4jc_25', label = 'Luna · Rose' },
    { id = 'e4jc_26', label = 'Luna · Lilac' },
    { id = 'e4jc_27', label = 'Luna · Mint' },
    { id = 'e4jc_28', label = 'Luna · Sky' },
    { id = 'e4jc_29', label = 'Luna · Peach' },
    { id = 'e4jc_30', label = 'Luna · Honey' },
    { id = 'e4jc_31', label = 'Luna · Orchid' },
    { id = 'e4jc_32', label = 'Luna · Lagoon' },
    { id = 'e4jc_33', label = 'Luna · Sakura' },
    { id = 'e4jc_34', label = 'Luna · Glacier' },
    { id = 'e4jc_35', label = 'Luna · Sorbet' },
    { id = 'e4jc_36', label = 'Luna · Twilight' },
    { id = 'e4jc_37', label = 'Nova · Rose' },
    { id = 'e4jc_38', label = 'Nova · Lilac' },
    { id = 'e4jc_39', label = 'Nova · Mint' },
    { id = 'e4jc_40', label = 'Nova · Sky' },
    { id = 'e4jc_41', label = 'Nova · Peach' },
    { id = 'e4jc_42', label = 'Nova · Honey' },
    { id = 'e4jc_43', label = 'Nova · Orchid' },
    { id = 'e4jc_44', label = 'Nova · Lagoon' },
    { id = 'e4jc_45', label = 'Nova · Sakura' },
    { id = 'e4jc_46', label = 'Nova · Glacier' },
    { id = 'e4jc_47', label = 'Nova · Sorbet' },
    { id = 'e4jc_48', label = 'Nova · Twilight' },
}
end)
`,"modules/dreamclouds/shared/catalog.lua":`E4.module('dreamclouds',function(_ENV)
-- You can rename IDs and labels. Keep the model order.
DreamCloudsCatalog = {
    { id = 'e4dc_01', label = 'Nimbus · Blush' },
    { id = 'e4dc_02', label = 'Nimbus · Apricot' },
    { id = 'e4dc_03', label = 'Nimbus · Custard' },
    { id = 'e4dc_04', label = 'Nimbus · Pistachio' },
    { id = 'e4dc_05', label = 'Nimbus · Mint' },
    { id = 'e4dc_06', label = 'Nimbus · Lagoon' },
    { id = 'e4dc_07', label = 'Nimbus · Sky' },
    { id = 'e4dc_08', label = 'Nimbus · Periwinkle' },
    { id = 'e4dc_09', label = 'Nimbus · Lavender' },
    { id = 'e4dc_10', label = 'Nimbus · Orchid' },
    { id = 'e4dc_11', label = 'Nimbus · Sorbet' },
    { id = 'e4dc_12', label = 'Nimbus · Moonlight' },
    { id = 'e4dc_13', label = 'Lullaby · Blush' },
    { id = 'e4dc_14', label = 'Lullaby · Apricot' },
    { id = 'e4dc_15', label = 'Lullaby · Custard' },
    { id = 'e4dc_16', label = 'Lullaby · Pistachio' },
    { id = 'e4dc_17', label = 'Lullaby · Mint' },
    { id = 'e4dc_18', label = 'Lullaby · Lagoon' },
    { id = 'e4dc_19', label = 'Lullaby · Sky' },
    { id = 'e4dc_20', label = 'Lullaby · Periwinkle' },
    { id = 'e4dc_21', label = 'Lullaby · Lavender' },
    { id = 'e4dc_22', label = 'Lullaby · Orchid' },
    { id = 'e4dc_23', label = 'Lullaby · Sorbet' },
    { id = 'e4dc_24', label = 'Lullaby · Moonlight' },
    { id = 'e4dc_25', label = 'Hop · Blush' },
    { id = 'e4dc_26', label = 'Hop · Apricot' },
    { id = 'e4dc_27', label = 'Hop · Custard' },
    { id = 'e4dc_28', label = 'Hop · Pistachio' },
    { id = 'e4dc_29', label = 'Hop · Mint' },
    { id = 'e4dc_30', label = 'Hop · Lagoon' },
    { id = 'e4dc_31', label = 'Hop · Sky' },
    { id = 'e4dc_32', label = 'Hop · Periwinkle' },
    { id = 'e4dc_33', label = 'Hop · Lavender' },
    { id = 'e4dc_34', label = 'Hop · Orchid' },
    { id = 'e4dc_35', label = 'Hop · Sorbet' },
    { id = 'e4dc_36', label = 'Hop · Moonlight' },
    { id = 'e4dc_37', label = 'Tiara · Blush' },
    { id = 'e4dc_38', label = 'Tiara · Apricot' },
    { id = 'e4dc_39', label = 'Tiara · Custard' },
    { id = 'e4dc_40', label = 'Tiara · Pistachio' },
    { id = 'e4dc_41', label = 'Tiara · Mint' },
    { id = 'e4dc_42', label = 'Tiara · Lagoon' },
    { id = 'e4dc_43', label = 'Tiara · Sky' },
    { id = 'e4dc_44', label = 'Tiara · Periwinkle' },
    { id = 'e4dc_45', label = 'Tiara · Lavender' },
    { id = 'e4dc_46', label = 'Tiara · Orchid' },
    { id = 'e4dc_47', label = 'Tiara · Sorbet' },
    { id = 'e4dc_48', label = 'Tiara · Moonlight' },
}
end)
`,"modules/pastelhorns/shared/catalog.lua":`E4.module('pastelhorns',function(_ENV)
-- Keep the row order. Only edit item IDs and labels.
PastelHornsCatalog = {
    { id = 'e4ph_01', label = 'Sugar · Rose' },
    { id = 'e4ph_02', label = 'Sugar · Lilac' },
    { id = 'e4ph_03', label = 'Sugar · Mint' },
    { id = 'e4ph_04', label = 'Sugar · Sky' },
    { id = 'e4ph_05', label = 'Sugar · Peach' },
    { id = 'e4ph_06', label = 'Sugar · Vanilla' },
    { id = 'e4ph_07', label = 'Sugar · Sorbet' },
    { id = 'e4ph_08', label = 'Sugar · Aurora' },
    { id = 'e4ph_09', label = 'Spiral · Rose' },
    { id = 'e4ph_10', label = 'Spiral · Lilac' },
    { id = 'e4ph_11', label = 'Spiral · Mint' },
    { id = 'e4ph_12', label = 'Spiral · Sky' },
    { id = 'e4ph_13', label = 'Spiral · Peach' },
    { id = 'e4ph_14', label = 'Spiral · Vanilla' },
    { id = 'e4ph_15', label = 'Spiral · Sorbet' },
    { id = 'e4ph_16', label = 'Spiral · Aurora' },
    { id = 'e4ph_17', label = 'Blossom · Rose' },
    { id = 'e4ph_18', label = 'Blossom · Lilac' },
    { id = 'e4ph_19', label = 'Blossom · Mint' },
    { id = 'e4ph_20', label = 'Blossom · Sky' },
    { id = 'e4ph_21', label = 'Blossom · Peach' },
    { id = 'e4ph_22', label = 'Blossom · Vanilla' },
    { id = 'e4ph_23', label = 'Blossom · Sorbet' },
    { id = 'e4ph_24', label = 'Blossom · Aurora' },
    { id = 'e4ph_25', label = 'Twist · Rose' },
    { id = 'e4ph_26', label = 'Twist · Lilac' },
    { id = 'e4ph_27', label = 'Twist · Mint' },
    { id = 'e4ph_28', label = 'Twist · Sky' },
    { id = 'e4ph_29', label = 'Twist · Peach' },
    { id = 'e4ph_30', label = 'Twist · Vanilla' },
    { id = 'e4ph_31', label = 'Twist · Sorbet' },
    { id = 'e4ph_32', label = 'Twist · Aurora' },
    { id = 'e4ph_33', label = 'Orbit · Rose' },
    { id = 'e4ph_34', label = 'Orbit · Lilac' },
    { id = 'e4ph_35', label = 'Orbit · Mint' },
    { id = 'e4ph_36', label = 'Orbit · Sky' },
    { id = 'e4ph_37', label = 'Orbit · Peach' },
    { id = 'e4ph_38', label = 'Orbit · Vanilla' },
    { id = 'e4ph_39', label = 'Orbit · Sorbet' },
    { id = 'e4ph_40', label = 'Orbit · Aurora' },
    { id = 'e4ph_41', label = 'Crescent · Rose' },
    { id = 'e4ph_42', label = 'Crescent · Lilac' },
    { id = 'e4ph_43', label = 'Crescent · Mint' },
    { id = 'e4ph_44', label = 'Crescent · Sky' },
    { id = 'e4ph_45', label = 'Crescent · Peach' },
    { id = 'e4ph_46', label = 'Crescent · Vanilla' },
    { id = 'e4ph_47', label = 'Crescent · Sorbet' },
    { id = 'e4ph_48', label = 'Crescent · Aurora' },
}
end)
`,"modules/gifts/shared/catalog.lua":`E4.module('gifts',function(_ENV)
-- Edit the labels and prices in your shops. Keep each model ID stable.
Gifts = {
    {id='e4g_dueto_rubi',series='serenade',form='dueto',tone='rubi',name='Dueto',pose='box',hex='#c51b42',desc={es='Canasta de rosas y dos ositos',en='Rose basket with two bears',pt='Cesta de rosas e dois ursinhos'},finish={es='Rubí',en='Ruby',pt='Rubi'}},
    {id='e4g_dueto_rosa',series='serenade',form='dueto',tone='rosa',name='Dueto',pose='box',hex='#ff7aad',desc={es='Canasta de rosas y dos ositos',en='Rose basket with two bears',pt='Cesta de rosas e dois ursinhos'},finish={es='Rosa',en='Pink',pt='Rosa'}},
    {id='e4g_dueto_uva',series='serenade',form='dueto',tone='uva',name='Dueto',pose='box',hex='#9051e8',desc={es='Canasta de rosas y dos ositos',en='Rose basket with two bears',pt='Cesta de rosas e dois ursinhos'},finish={es='Violeta',en='Violet',pt='Violeta'}},
    {id='e4g_dueto_azul',series='serenade',form='dueto',tone='azul',name='Dueto',pose='box',hex='#2158d7',desc={es='Canasta de rosas y dos ositos',en='Rose basket with two bears',pt='Cesta de rosas e dois ursinhos'},finish={es='Zafiro',en='Sapphire',pt='Safira'}},
    {id='e4g_dueto_menta',series='serenade',form='dueto',tone='menta',name='Dueto',pose='box',hex='#14af91',desc={es='Canasta de rosas y dos ositos',en='Rose basket with two bears',pt='Cesta de rosas e dois ursinhos'},finish={es='Jade',en='Jade',pt='Jade'}},
    {id='e4g_dueto_sol',series='serenade',form='dueto',tone='sol',name='Dueto',pose='box',hex='#f89438',desc={es='Canasta de rosas y dos ositos',en='Rose basket with two bears',pt='Cesta de rosas e dois ursinhos'},finish={es='Damasco',en='Apricot',pt='Damasco'}},
    {id='e4g_dueto_perla',series='serenade',form='dueto',tone='perla',name='Dueto',pose='box',hex='#ffeac8',desc={es='Canasta de rosas y dos ositos',en='Rose basket with two bears',pt='Cesta de rosas e dois ursinhos'},finish={es='Perla',en='Pearl',pt='Pérola'}},
    {id='e4g_dueto_noche',series='serenade',form='dueto',tone='noche',name='Dueto',pose='box',hex='#3d324e',desc={es='Canasta de rosas y dos ositos',en='Rose basket with two bears',pt='Cesta de rosas e dois ursinhos'},finish={es='Medianoche',en='Midnight',pt='Meia-noite'}},
    {id='e4g_tesoro_rubi',series='serenade',form='tesoro',tone='rubi',name='Tesoro',pose='stem',hex='#c51b42',desc={es='Abanico de billetes y rosas',en='Money fan and roses',pt='Leque de notas e rosas'},finish={es='Rubí',en='Ruby',pt='Rubi'}},
    {id='e4g_tesoro_rosa',series='serenade',form='tesoro',tone='rosa',name='Tesoro',pose='stem',hex='#ff7aad',desc={es='Abanico de billetes y rosas',en='Money fan and roses',pt='Leque de notas e rosas'},finish={es='Rosa',en='Pink',pt='Rosa'}},
    {id='e4g_tesoro_uva',series='serenade',form='tesoro',tone='uva',name='Tesoro',pose='stem',hex='#9051e8',desc={es='Abanico de billetes y rosas',en='Money fan and roses',pt='Leque de notas e rosas'},finish={es='Violeta',en='Violet',pt='Violeta'}},
    {id='e4g_tesoro_azul',series='serenade',form='tesoro',tone='azul',name='Tesoro',pose='stem',hex='#2158d7',desc={es='Abanico de billetes y rosas',en='Money fan and roses',pt='Leque de notas e rosas'},finish={es='Zafiro',en='Sapphire',pt='Safira'}},
    {id='e4g_tesoro_menta',series='serenade',form='tesoro',tone='menta',name='Tesoro',pose='stem',hex='#14af91',desc={es='Abanico de billetes y rosas',en='Money fan and roses',pt='Leque de notas e rosas'},finish={es='Jade',en='Jade',pt='Jade'}},
    {id='e4g_tesoro_sol',series='serenade',form='tesoro',tone='sol',name='Tesoro',pose='stem',hex='#f89438',desc={es='Abanico de billetes y rosas',en='Money fan and roses',pt='Leque de notas e rosas'},finish={es='Damasco',en='Apricot',pt='Damasco'}},
    {id='e4g_tesoro_perla',series='serenade',form='tesoro',tone='perla',name='Tesoro',pose='stem',hex='#ffeac8',desc={es='Abanico de billetes y rosas',en='Money fan and roses',pt='Leque de notas e rosas'},finish={es='Perla',en='Pearl',pt='Pérola'}},
    {id='e4g_tesoro_noche',series='serenade',form='tesoro',tone='noche',name='Tesoro',pose='stem',hex='#3d324e',desc={es='Abanico de billetes y rosas',en='Money fan and roses',pt='Leque de notas e rosas'},finish={es='Medianoche',en='Midnight',pt='Meia-noite'}},
    {id='e4g_fiesta_rubi',series='serenade',form='fiesta',tone='rubi',name='Fiesta',pose='hug',hex='#c51b42',desc={es='Oso de fiesta con globos',en='Party bear with balloons',pt='Urso de festa com balões'},finish={es='Rubí',en='Ruby',pt='Rubi'}},
    {id='e4g_fiesta_rosa',series='serenade',form='fiesta',tone='rosa',name='Fiesta',pose='hug',hex='#ff7aad',desc={es='Oso de fiesta con globos',en='Party bear with balloons',pt='Urso de festa com balões'},finish={es='Rosa',en='Pink',pt='Rosa'}},
    {id='e4g_fiesta_uva',series='serenade',form='fiesta',tone='uva',name='Fiesta',pose='hug',hex='#9051e8',desc={es='Oso de fiesta con globos',en='Party bear with balloons',pt='Urso de festa com balões'},finish={es='Violeta',en='Violet',pt='Violeta'}},
    {id='e4g_fiesta_azul',series='serenade',form='fiesta',tone='azul',name='Fiesta',pose='hug',hex='#2158d7',desc={es='Oso de fiesta con globos',en='Party bear with balloons',pt='Urso de festa com balões'},finish={es='Zafiro',en='Sapphire',pt='Safira'}},
    {id='e4g_fiesta_menta',series='serenade',form='fiesta',tone='menta',name='Fiesta',pose='hug',hex='#14af91',desc={es='Oso de fiesta con globos',en='Party bear with balloons',pt='Urso de festa com balões'},finish={es='Jade',en='Jade',pt='Jade'}},
    {id='e4g_fiesta_sol',series='serenade',form='fiesta',tone='sol',name='Fiesta',pose='hug',hex='#f89438',desc={es='Oso de fiesta con globos',en='Party bear with balloons',pt='Urso de festa com balões'},finish={es='Damasco',en='Apricot',pt='Damasco'}},
    {id='e4g_fiesta_perla',series='serenade',form='fiesta',tone='perla',name='Fiesta',pose='hug',hex='#ffeac8',desc={es='Oso de fiesta con globos',en='Party bear with balloons',pt='Urso de festa com balões'},finish={es='Perla',en='Pearl',pt='Pérola'}},
    {id='e4g_fiesta_noche',series='serenade',form='fiesta',tone='noche',name='Fiesta',pose='hug',hex='#3d324e',desc={es='Oso de fiesta con globos',en='Party bear with balloons',pt='Urso de festa com balões'},finish={es='Medianoche',en='Midnight',pt='Meia-noite'}},
    {id='e4g_opera_rubi',series='serenade',form='opera',tone='rubi',name='Ópera',pose='box',hex='#c51b42',desc={es='Piano de cola con rosas',en='Grand piano rose box',pt='Piano de cauda com rosas'},finish={es='Rubí',en='Ruby',pt='Rubi'}},
    {id='e4g_opera_rosa',series='serenade',form='opera',tone='rosa',name='Ópera',pose='box',hex='#ff7aad',desc={es='Piano de cola con rosas',en='Grand piano rose box',pt='Piano de cauda com rosas'},finish={es='Rosa',en='Pink',pt='Rosa'}},
    {id='e4g_opera_uva',series='serenade',form='opera',tone='uva',name='Ópera',pose='box',hex='#9051e8',desc={es='Piano de cola con rosas',en='Grand piano rose box',pt='Piano de cauda com rosas'},finish={es='Violeta',en='Violet',pt='Violeta'}},
    {id='e4g_opera_azul',series='serenade',form='opera',tone='azul',name='Ópera',pose='box',hex='#2158d7',desc={es='Piano de cola con rosas',en='Grand piano rose box',pt='Piano de cauda com rosas'},finish={es='Zafiro',en='Sapphire',pt='Safira'}},
    {id='e4g_opera_menta',series='serenade',form='opera',tone='menta',name='Ópera',pose='box',hex='#14af91',desc={es='Piano de cola con rosas',en='Grand piano rose box',pt='Piano de cauda com rosas'},finish={es='Jade',en='Jade',pt='Jade'}},
    {id='e4g_opera_sol',series='serenade',form='opera',tone='sol',name='Ópera',pose='box',hex='#f89438',desc={es='Piano de cola con rosas',en='Grand piano rose box',pt='Piano de cauda com rosas'},finish={es='Damasco',en='Apricot',pt='Damasco'}},
    {id='e4g_opera_perla',series='serenade',form='opera',tone='perla',name='Ópera',pose='box',hex='#ffeac8',desc={es='Piano de cola con rosas',en='Grand piano rose box',pt='Piano de cauda com rosas'},finish={es='Perla',en='Pearl',pt='Pérola'}},
    {id='e4g_opera_noche',series='serenade',form='opera',tone='noche',name='Ópera',pose='box',hex='#3d324e',desc={es='Piano de cola con rosas',en='Grand piano rose box',pt='Piano de cauda com rosas'},finish={es='Medianoche',en='Midnight',pt='Meia-noite'}},
    {id='e4g_beso_rubi',series='serenade',form='beso',tone='rubi',name='Beso',pose='box',hex='#c51b42',desc={es='Corazón de rosas y perlas',en='Heart of roses and pearls',pt='Coração de rosas e pérolas'},finish={es='Rubí',en='Ruby',pt='Rubi'}},
    {id='e4g_beso_rosa',series='serenade',form='beso',tone='rosa',name='Beso',pose='box',hex='#ff7aad',desc={es='Corazón de rosas y perlas',en='Heart of roses and pearls',pt='Coração de rosas e pérolas'},finish={es='Rosa',en='Pink',pt='Rosa'}},
    {id='e4g_beso_uva',series='serenade',form='beso',tone='uva',name='Beso',pose='box',hex='#9051e8',desc={es='Corazón de rosas y perlas',en='Heart of roses and pearls',pt='Coração de rosas e pérolas'},finish={es='Violeta',en='Violet',pt='Violeta'}},
    {id='e4g_beso_azul',series='serenade',form='beso',tone='azul',name='Beso',pose='box',hex='#2158d7',desc={es='Corazón de rosas y perlas',en='Heart of roses and pearls',pt='Coração de rosas e pérolas'},finish={es='Zafiro',en='Sapphire',pt='Safira'}},
    {id='e4g_beso_menta',series='serenade',form='beso',tone='menta',name='Beso',pose='box',hex='#14af91',desc={es='Corazón de rosas y perlas',en='Heart of roses and pearls',pt='Coração de rosas e pérolas'},finish={es='Jade',en='Jade',pt='Jade'}},
    {id='e4g_beso_sol',series='serenade',form='beso',tone='sol',name='Beso',pose='box',hex='#f89438',desc={es='Corazón de rosas y perlas',en='Heart of roses and pearls',pt='Coração de rosas e pérolas'},finish={es='Damasco',en='Apricot',pt='Damasco'}},
    {id='e4g_beso_perla',series='serenade',form='beso',tone='perla',name='Beso',pose='box',hex='#ffeac8',desc={es='Corazón de rosas y perlas',en='Heart of roses and pearls',pt='Coração de rosas e pérolas'},finish={es='Perla',en='Pearl',pt='Pérola'}},
    {id='e4g_beso_noche',series='serenade',form='beso',tone='noche',name='Beso',pose='box',hex='#3d324e',desc={es='Corazón de rosas y perlas',en='Heart of roses and pearls',pt='Coração de rosas e pérolas'},finish={es='Medianoche',en='Midnight',pt='Meia-noite'}},
    {id='e4g_fondue_rubi',series='serenade',form='fondue',tone='rubi',name='Fondue',pose='stem',hex='#c51b42',desc={es='Ramo de frutillas y chocolate',en='Chocolate strawberry bouquet',pt='Buquê de morangos e chocolate'},finish={es='Rubí',en='Ruby',pt='Rubi'}},
    {id='e4g_fondue_rosa',series='serenade',form='fondue',tone='rosa',name='Fondue',pose='stem',hex='#ff7aad',desc={es='Ramo de frutillas y chocolate',en='Chocolate strawberry bouquet',pt='Buquê de morangos e chocolate'},finish={es='Rosa',en='Pink',pt='Rosa'}},
    {id='e4g_fondue_uva',series='serenade',form='fondue',tone='uva',name='Fondue',pose='stem',hex='#9051e8',desc={es='Ramo de frutillas y chocolate',en='Chocolate strawberry bouquet',pt='Buquê de morangos e chocolate'},finish={es='Violeta',en='Violet',pt='Violeta'}},
    {id='e4g_fondue_azul',series='serenade',form='fondue',tone='azul',name='Fondue',pose='stem',hex='#2158d7',desc={es='Ramo de frutillas y chocolate',en='Chocolate strawberry bouquet',pt='Buquê de morangos e chocolate'},finish={es='Zafiro',en='Sapphire',pt='Safira'}},
    {id='e4g_fondue_menta',series='serenade',form='fondue',tone='menta',name='Fondue',pose='stem',hex='#14af91',desc={es='Ramo de frutillas y chocolate',en='Chocolate strawberry bouquet',pt='Buquê de morangos e chocolate'},finish={es='Jade',en='Jade',pt='Jade'}},
    {id='e4g_fondue_sol',series='serenade',form='fondue',tone='sol',name='Fondue',pose='stem',hex='#f89438',desc={es='Ramo de frutillas y chocolate',en='Chocolate strawberry bouquet',pt='Buquê de morangos e chocolate'},finish={es='Damasco',en='Apricot',pt='Damasco'}},
    {id='e4g_fondue_perla',series='serenade',form='fondue',tone='perla',name='Fondue',pose='stem',hex='#ffeac8',desc={es='Ramo de frutillas y chocolate',en='Chocolate strawberry bouquet',pt='Buquê de morangos e chocolate'},finish={es='Perla',en='Pearl',pt='Pérola'}},
    {id='e4g_fondue_noche',series='serenade',form='fondue',tone='noche',name='Fondue',pose='stem',hex='#3d324e',desc={es='Ramo de frutillas y chocolate',en='Chocolate strawberry bouquet',pt='Buquê de morangos e chocolate'},finish={es='Medianoche',en='Midnight',pt='Meia-noite'}},
    {id='e4g_dulce_rubi',series='serenade',form='dulce',tone='rubi',name='Dulce',pose='box',hex='#c51b42',desc={es='Bombones, rosas y alianzas',en='Chocolates, roses and rings',pt='Bombons, rosas e alianças'},finish={es='Rubí',en='Ruby',pt='Rubi'}},
    {id='e4g_dulce_rosa',series='serenade',form='dulce',tone='rosa',name='Dulce',pose='box',hex='#ff7aad',desc={es='Bombones, rosas y alianzas',en='Chocolates, roses and rings',pt='Bombons, rosas e alianças'},finish={es='Rosa',en='Pink',pt='Rosa'}},
    {id='e4g_dulce_uva',series='serenade',form='dulce',tone='uva',name='Dulce',pose='box',hex='#9051e8',desc={es='Bombones, rosas y alianzas',en='Chocolates, roses and rings',pt='Bombons, rosas e alianças'},finish={es='Violeta',en='Violet',pt='Violeta'}},
    {id='e4g_dulce_azul',series='serenade',form='dulce',tone='azul',name='Dulce',pose='box',hex='#2158d7',desc={es='Bombones, rosas y alianzas',en='Chocolates, roses and rings',pt='Bombons, rosas e alianças'},finish={es='Zafiro',en='Sapphire',pt='Safira'}},
    {id='e4g_dulce_menta',series='serenade',form='dulce',tone='menta',name='Dulce',pose='box',hex='#14af91',desc={es='Bombones, rosas y alianzas',en='Chocolates, roses and rings',pt='Bombons, rosas e alianças'},finish={es='Jade',en='Jade',pt='Jade'}},
    {id='e4g_dulce_sol',series='serenade',form='dulce',tone='sol',name='Dulce',pose='box',hex='#f89438',desc={es='Bombones, rosas y alianzas',en='Chocolates, roses and rings',pt='Bombons, rosas e alianças'},finish={es='Damasco',en='Apricot',pt='Damasco'}},
    {id='e4g_dulce_perla',series='serenade',form='dulce',tone='perla',name='Dulce',pose='box',hex='#ffeac8',desc={es='Bombones, rosas y alianzas',en='Chocolates, roses and rings',pt='Bombons, rosas e alianças'},finish={es='Perla',en='Pearl',pt='Pérola'}},
    {id='e4g_dulce_noche',series='serenade',form='dulce',tone='noche',name='Dulce',pose='box',hex='#3d324e',desc={es='Bombones, rosas y alianzas',en='Chocolates, roses and rings',pt='Bombons, rosas e alianças'},finish={es='Medianoche',en='Midnight',pt='Meia-noite'}},
    {id='e4g_abrazo_rubi',series='serenade',form='abrazo',tone='rubi',name='Abrazo',pose='hug',hex='#c51b42',desc={es='Oso dormido con estrella',en='Sleeping bear with a star',pt='Urso dormindo com estrela'},finish={es='Rubí',en='Ruby',pt='Rubi'}},
    {id='e4g_abrazo_rosa',series='serenade',form='abrazo',tone='rosa',name='Abrazo',pose='hug',hex='#ff7aad',desc={es='Oso dormido con estrella',en='Sleeping bear with a star',pt='Urso dormindo com estrela'},finish={es='Rosa',en='Pink',pt='Rosa'}},
    {id='e4g_abrazo_uva',series='serenade',form='abrazo',tone='uva',name='Abrazo',pose='hug',hex='#9051e8',desc={es='Oso dormido con estrella',en='Sleeping bear with a star',pt='Urso dormindo com estrela'},finish={es='Violeta',en='Violet',pt='Violeta'}},
    {id='e4g_abrazo_azul',series='serenade',form='abrazo',tone='azul',name='Abrazo',pose='hug',hex='#2158d7',desc={es='Oso dormido con estrella',en='Sleeping bear with a star',pt='Urso dormindo com estrela'},finish={es='Zafiro',en='Sapphire',pt='Safira'}},
    {id='e4g_abrazo_menta',series='serenade',form='abrazo',tone='menta',name='Abrazo',pose='hug',hex='#14af91',desc={es='Oso dormido con estrella',en='Sleeping bear with a star',pt='Urso dormindo com estrela'},finish={es='Jade',en='Jade',pt='Jade'}},
    {id='e4g_abrazo_sol',series='serenade',form='abrazo',tone='sol',name='Abrazo',pose='hug',hex='#f89438',desc={es='Oso dormido con estrella',en='Sleeping bear with a star',pt='Urso dormindo com estrela'},finish={es='Damasco',en='Apricot',pt='Damasco'}},
    {id='e4g_abrazo_perla',series='serenade',form='abrazo',tone='perla',name='Abrazo',pose='hug',hex='#ffeac8',desc={es='Oso dormido con estrella',en='Sleeping bear with a star',pt='Urso dormindo com estrela'},finish={es='Perla',en='Pearl',pt='Pérola'}},
    {id='e4g_abrazo_noche',series='serenade',form='abrazo',tone='noche',name='Abrazo',pose='hug',hex='#3d324e',desc={es='Oso dormido con estrella',en='Sleeping bear with a star',pt='Urso dormindo com estrela'},finish={es='Medianoche',en='Midnight',pt='Meia-noite'}},
    {id='e4g_joya_rubi',series='serenade',form='joya',tone='rubi',name='Joya',pose='box',hex='#c51b42',desc={es='Carrusel de rosas con osito',en='Teddy and rose carousel',pt='Carrossel de rosas com ursinho'},finish={es='Rubí',en='Ruby',pt='Rubi'}},
    {id='e4g_joya_rosa',series='serenade',form='joya',tone='rosa',name='Joya',pose='box',hex='#ff7aad',desc={es='Carrusel de rosas con osito',en='Teddy and rose carousel',pt='Carrossel de rosas com ursinho'},finish={es='Rosa',en='Pink',pt='Rosa'}},
    {id='e4g_joya_uva',series='serenade',form='joya',tone='uva',name='Joya',pose='box',hex='#9051e8',desc={es='Carrusel de rosas con osito',en='Teddy and rose carousel',pt='Carrossel de rosas com ursinho'},finish={es='Violeta',en='Violet',pt='Violeta'}},
    {id='e4g_joya_azul',series='serenade',form='joya',tone='azul',name='Joya',pose='box',hex='#2158d7',desc={es='Carrusel de rosas con osito',en='Teddy and rose carousel',pt='Carrossel de rosas com ursinho'},finish={es='Zafiro',en='Sapphire',pt='Safira'}},
    {id='e4g_joya_menta',series='serenade',form='joya',tone='menta',name='Joya',pose='box',hex='#14af91',desc={es='Carrusel de rosas con osito',en='Teddy and rose carousel',pt='Carrossel de rosas com ursinho'},finish={es='Jade',en='Jade',pt='Jade'}},
    {id='e4g_joya_sol',series='serenade',form='joya',tone='sol',name='Joya',pose='box',hex='#f89438',desc={es='Carrusel de rosas con osito',en='Teddy and rose carousel',pt='Carrossel de rosas com ursinho'},finish={es='Damasco',en='Apricot',pt='Damasco'}},
    {id='e4g_joya_perla',series='serenade',form='joya',tone='perla',name='Joya',pose='box',hex='#ffeac8',desc={es='Carrusel de rosas con osito',en='Teddy and rose carousel',pt='Carrossel de rosas com ursinho'},finish={es='Perla',en='Pearl',pt='Pérola'}},
    {id='e4g_joya_noche',series='serenade',form='joya',tone='noche',name='Joya',pose='box',hex='#3d324e',desc={es='Carrusel de rosas con osito',en='Teddy and rose carousel',pt='Carrossel de rosas com ursinho'},finish={es='Medianoche',en='Midnight',pt='Meia-noite'}},
    {id='e4g_cita_rubi',form='cita',tone='rubi',name='Primera cita',pose='box',hex='#c51b42',desc={es='Caja de bombones y rosas',en='Chocolates and roses',pt='Chocolates e rosas'},finish={es='Rubí',en='Ruby',pt='Rubi'}},
    {id='e4g_cita_rosa',form='cita',tone='rosa',name='Primera cita',pose='box',hex='#ff7aad',desc={es='Caja de bombones y rosas',en='Chocolates and roses',pt='Chocolates e rosas'},finish={es='Rosa',en='Pink',pt='Rosa'}},
    {id='e4g_cita_uva',form='cita',tone='uva',name='Primera cita',pose='box',hex='#9051e8',desc={es='Caja de bombones y rosas',en='Chocolates and roses',pt='Chocolates e rosas'},finish={es='Violeta',en='Violet',pt='Violeta'}},
    {id='e4g_cita_azul',form='cita',tone='azul',name='Primera cita',pose='box',hex='#2158d7',desc={es='Caja de bombones y rosas',en='Chocolates and roses',pt='Chocolates e rosas'},finish={es='Zafiro',en='Sapphire',pt='Safira'}},
    {id='e4g_cita_menta',form='cita',tone='menta',name='Primera cita',pose='box',hex='#14af91',desc={es='Caja de bombones y rosas',en='Chocolates and roses',pt='Chocolates e rosas'},finish={es='Jade',en='Jade',pt='Jade'}},
    {id='e4g_cita_sol',form='cita',tone='sol',name='Primera cita',pose='box',hex='#f89438',desc={es='Caja de bombones y rosas',en='Chocolates and roses',pt='Chocolates e rosas'},finish={es='Damasco',en='Apricot',pt='Damasco'}},
    {id='e4g_cita_perla',form='cita',tone='perla',name='Primera cita',pose='box',hex='#ffeac8',desc={es='Caja de bombones y rosas',en='Chocolates and roses',pt='Chocolates e rosas'},finish={es='Perla',en='Pearl',pt='Pérola'}},
    {id='e4g_cita_noche',form='cita',tone='noche',name='Primera cita',pose='box',hex='#3d324e',desc={es='Caja de bombones y rosas',en='Chocolates and roses',pt='Chocolates e rosas'},finish={es='Medianoche',en='Midnight',pt='Meia-noite'}},
    {id='e4g_miel_rubi',form='miel',tone='rubi',name='Miel',pose='hug',hex='#c51b42',desc={es='Oso gigante',en='Giant teddy',pt='Urso gigante'},finish={es='Rubí',en='Ruby',pt='Rubi'}},
    {id='e4g_miel_rosa',form='miel',tone='rosa',name='Miel',pose='hug',hex='#ff7aad',desc={es='Oso gigante',en='Giant teddy',pt='Urso gigante'},finish={es='Rosa',en='Pink',pt='Rosa'}},
    {id='e4g_miel_uva',form='miel',tone='uva',name='Miel',pose='hug',hex='#9051e8',desc={es='Oso gigante',en='Giant teddy',pt='Urso gigante'},finish={es='Violeta',en='Violet',pt='Violeta'}},
    {id='e4g_miel_azul',form='miel',tone='azul',name='Miel',pose='hug',hex='#2158d7',desc={es='Oso gigante',en='Giant teddy',pt='Urso gigante'},finish={es='Zafiro',en='Sapphire',pt='Safira'}},
    {id='e4g_miel_menta',form='miel',tone='menta',name='Miel',pose='hug',hex='#14af91',desc={es='Oso gigante',en='Giant teddy',pt='Urso gigante'},finish={es='Jade',en='Jade',pt='Jade'}},
    {id='e4g_miel_sol',form='miel',tone='sol',name='Miel',pose='hug',hex='#f89438',desc={es='Oso gigante',en='Giant teddy',pt='Urso gigante'},finish={es='Damasco',en='Apricot',pt='Damasco'}},
    {id='e4g_miel_perla',form='miel',tone='perla',name='Miel',pose='hug',hex='#ffeac8',desc={es='Oso gigante',en='Giant teddy',pt='Urso gigante'},finish={es='Perla',en='Pearl',pt='Pérola'}},
    {id='e4g_miel_noche',form='miel',tone='noche',name='Miel',pose='hug',hex='#3d324e',desc={es='Oso gigante',en='Giant teddy',pt='Urso gigante'},finish={es='Medianoche',en='Midnight',pt='Meia-noite'}},
    {id='e4g_latido_rubi',form='latido',tone='rubi',name='Latido',pose='box',hex='#c51b42',desc={es='Corazón de rosas',en='Heart of roses',pt='Coração de rosas'},finish={es='Rubí',en='Ruby',pt='Rubi'}},
    {id='e4g_latido_rosa',form='latido',tone='rosa',name='Latido',pose='box',hex='#ff7aad',desc={es='Corazón de rosas',en='Heart of roses',pt='Coração de rosas'},finish={es='Rosa',en='Pink',pt='Rosa'}},
    {id='e4g_latido_uva',form='latido',tone='uva',name='Latido',pose='box',hex='#9051e8',desc={es='Corazón de rosas',en='Heart of roses',pt='Coração de rosas'},finish={es='Violeta',en='Violet',pt='Violeta'}},
    {id='e4g_latido_azul',form='latido',tone='azul',name='Latido',pose='box',hex='#2158d7',desc={es='Corazón de rosas',en='Heart of roses',pt='Coração de rosas'},finish={es='Zafiro',en='Sapphire',pt='Safira'}},
    {id='e4g_latido_menta',form='latido',tone='menta',name='Latido',pose='box',hex='#14af91',desc={es='Corazón de rosas',en='Heart of roses',pt='Coração de rosas'},finish={es='Jade',en='Jade',pt='Jade'}},
    {id='e4g_latido_sol',form='latido',tone='sol',name='Latido',pose='box',hex='#f89438',desc={es='Corazón de rosas',en='Heart of roses',pt='Coração de rosas'},finish={es='Damasco',en='Apricot',pt='Damasco'}},
    {id='e4g_latido_perla',form='latido',tone='perla',name='Latido',pose='box',hex='#ffeac8',desc={es='Corazón de rosas',en='Heart of roses',pt='Coração de rosas'},finish={es='Perla',en='Pearl',pt='Pérola'}},
    {id='e4g_latido_noche',form='latido',tone='noche',name='Latido',pose='box',hex='#3d324e',desc={es='Corazón de rosas',en='Heart of roses',pt='Coração de rosas'},finish={es='Medianoche',en='Midnight',pt='Meia-noite'}},
    {id='e4g_fresa_rubi',form='fresa',tone='rubi',name='Tentación',pose='stem',hex='#c51b42',desc={es='Ramo de frutillas',en='Strawberry bouquet',pt='Buquê de morangos'},finish={es='Rubí',en='Ruby',pt='Rubi'}},
    {id='e4g_fresa_rosa',form='fresa',tone='rosa',name='Tentación',pose='stem',hex='#ff7aad',desc={es='Ramo de frutillas',en='Strawberry bouquet',pt='Buquê de morangos'},finish={es='Rosa',en='Pink',pt='Rosa'}},
    {id='e4g_fresa_uva',form='fresa',tone='uva',name='Tentación',pose='stem',hex='#9051e8',desc={es='Ramo de frutillas',en='Strawberry bouquet',pt='Buquê de morangos'},finish={es='Violeta',en='Violet',pt='Violeta'}},
    {id='e4g_fresa_azul',form='fresa',tone='azul',name='Tentación',pose='stem',hex='#2158d7',desc={es='Ramo de frutillas',en='Strawberry bouquet',pt='Buquê de morangos'},finish={es='Zafiro',en='Sapphire',pt='Safira'}},
    {id='e4g_fresa_menta',form='fresa',tone='menta',name='Tentación',pose='stem',hex='#14af91',desc={es='Ramo de frutillas',en='Strawberry bouquet',pt='Buquê de morangos'},finish={es='Jade',en='Jade',pt='Jade'}},
    {id='e4g_fresa_sol',form='fresa',tone='sol',name='Tentación',pose='stem',hex='#f89438',desc={es='Ramo de frutillas',en='Strawberry bouquet',pt='Buquê de morangos'},finish={es='Damasco',en='Apricot',pt='Damasco'}},
    {id='e4g_fresa_perla',form='fresa',tone='perla',name='Tentación',pose='stem',hex='#ffeac8',desc={es='Ramo de frutillas',en='Strawberry bouquet',pt='Buquê de morangos'},finish={es='Perla',en='Pearl',pt='Pérola'}},
    {id='e4g_fresa_noche',form='fresa',tone='noche',name='Tentación',pose='stem',hex='#3d324e',desc={es='Ramo de frutillas',en='Strawberry bouquet',pt='Buquê de morangos'},finish={es='Medianoche',en='Midnight',pt='Meia-noite'}},
    {id='e4g_lazo_rubi',form='lazo',tone='rubi',name='Lazo',pose='box',hex='#c51b42',desc={es='Osito en caja',en='Teddy keepsake box',pt='Urso na caixa'},finish={es='Rubí',en='Ruby',pt='Rubi'}},
    {id='e4g_lazo_rosa',form='lazo',tone='rosa',name='Lazo',pose='box',hex='#ff7aad',desc={es='Osito en caja',en='Teddy keepsake box',pt='Urso na caixa'},finish={es='Rosa',en='Pink',pt='Rosa'}},
    {id='e4g_lazo_uva',form='lazo',tone='uva',name='Lazo',pose='box',hex='#9051e8',desc={es='Osito en caja',en='Teddy keepsake box',pt='Urso na caixa'},finish={es='Violeta',en='Violet',pt='Violeta'}},
    {id='e4g_lazo_azul',form='lazo',tone='azul',name='Lazo',pose='box',hex='#2158d7',desc={es='Osito en caja',en='Teddy keepsake box',pt='Urso na caixa'},finish={es='Zafiro',en='Sapphire',pt='Safira'}},
    {id='e4g_lazo_menta',form='lazo',tone='menta',name='Lazo',pose='box',hex='#14af91',desc={es='Osito en caja',en='Teddy keepsake box',pt='Urso na caixa'},finish={es='Jade',en='Jade',pt='Jade'}},
    {id='e4g_lazo_sol',form='lazo',tone='sol',name='Lazo',pose='box',hex='#f89438',desc={es='Osito en caja',en='Teddy keepsake box',pt='Urso na caixa'},finish={es='Damasco',en='Apricot',pt='Damasco'}},
    {id='e4g_lazo_perla',form='lazo',tone='perla',name='Lazo',pose='box',hex='#ffeac8',desc={es='Osito en caja',en='Teddy keepsake box',pt='Urso na caixa'},finish={es='Perla',en='Pearl',pt='Pérola'}},
    {id='e4g_lazo_noche',form='lazo',tone='noche',name='Lazo',pose='box',hex='#3d324e',desc={es='Osito en caja',en='Teddy keepsake box',pt='Urso na caixa'},finish={es='Medianoche',en='Midnight',pt='Meia-noite'}},
    {id='e4g_vuelo_rubi',form='vuelo',tone='rubi',name='Vuelo',pose='hug',hex='#c51b42',desc={es='Oso con globos',en='Teddy and balloons',pt='Urso com balões'},finish={es='Rubí',en='Ruby',pt='Rubi'}},
    {id='e4g_vuelo_rosa',form='vuelo',tone='rosa',name='Vuelo',pose='hug',hex='#ff7aad',desc={es='Oso con globos',en='Teddy and balloons',pt='Urso com balões'},finish={es='Rosa',en='Pink',pt='Rosa'}},
    {id='e4g_vuelo_uva',form='vuelo',tone='uva',name='Vuelo',pose='hug',hex='#9051e8',desc={es='Oso con globos',en='Teddy and balloons',pt='Urso com balões'},finish={es='Violeta',en='Violet',pt='Violeta'}},
    {id='e4g_vuelo_azul',form='vuelo',tone='azul',name='Vuelo',pose='hug',hex='#2158d7',desc={es='Oso con globos',en='Teddy and balloons',pt='Urso com balões'},finish={es='Zafiro',en='Sapphire',pt='Safira'}},
    {id='e4g_vuelo_menta',form='vuelo',tone='menta',name='Vuelo',pose='hug',hex='#14af91',desc={es='Oso con globos',en='Teddy and balloons',pt='Urso com balões'},finish={es='Jade',en='Jade',pt='Jade'}},
    {id='e4g_vuelo_sol',form='vuelo',tone='sol',name='Vuelo',pose='hug',hex='#f89438',desc={es='Oso con globos',en='Teddy and balloons',pt='Urso com balões'},finish={es='Damasco',en='Apricot',pt='Damasco'}},
    {id='e4g_vuelo_perla',form='vuelo',tone='perla',name='Vuelo',pose='hug',hex='#ffeac8',desc={es='Oso con globos',en='Teddy and balloons',pt='Urso com balões'},finish={es='Perla',en='Pearl',pt='Pérola'}},
    {id='e4g_vuelo_noche',form='vuelo',tone='noche',name='Vuelo',pose='hug',hex='#3d324e',desc={es='Oso con globos',en='Teddy and balloons',pt='Urso com balões'},finish={es='Medianoche',en='Midnight',pt='Meia-noite'}},
    {id='e4g_fortuna_rubi',form='fortuna',tone='rubi',name='Fortuna',pose='stem',hex='#c51b42',desc={es='Ramo de dólares',en='Dollar bouquet',pt='Buquê de dólares'},finish={es='Rubí',en='Ruby',pt='Rubi'}},
    {id='e4g_fortuna_rosa',form='fortuna',tone='rosa',name='Fortuna',pose='stem',hex='#ff7aad',desc={es='Ramo de dólares',en='Dollar bouquet',pt='Buquê de dólares'},finish={es='Rosa',en='Pink',pt='Rosa'}},
    {id='e4g_fortuna_uva',form='fortuna',tone='uva',name='Fortuna',pose='stem',hex='#9051e8',desc={es='Ramo de dólares',en='Dollar bouquet',pt='Buquê de dólares'},finish={es='Violeta',en='Violet',pt='Violeta'}},
    {id='e4g_fortuna_azul',form='fortuna',tone='azul',name='Fortuna',pose='stem',hex='#2158d7',desc={es='Ramo de dólares',en='Dollar bouquet',pt='Buquê de dólares'},finish={es='Zafiro',en='Sapphire',pt='Safira'}},
    {id='e4g_fortuna_menta',form='fortuna',tone='menta',name='Fortuna',pose='stem',hex='#14af91',desc={es='Ramo de dólares',en='Dollar bouquet',pt='Buquê de dólares'},finish={es='Jade',en='Jade',pt='Jade'}},
    {id='e4g_fortuna_sol',form='fortuna',tone='sol',name='Fortuna',pose='stem',hex='#f89438',desc={es='Ramo de dólares',en='Dollar bouquet',pt='Buquê de dólares'},finish={es='Damasco',en='Apricot',pt='Damasco'}},
    {id='e4g_fortuna_perla',form='fortuna',tone='perla',name='Fortuna',pose='stem',hex='#ffeac8',desc={es='Ramo de dólares',en='Dollar bouquet',pt='Buquê de dólares'},finish={es='Perla',en='Pearl',pt='Pérola'}},
    {id='e4g_fortuna_noche',form='fortuna',tone='noche',name='Fortuna',pose='stem',hex='#3d324e',desc={es='Ramo de dólares',en='Dollar bouquet',pt='Buquê de dólares'},finish={es='Medianoche',en='Midnight',pt='Meia-noite'}},
    {id='e4g_nido_rubi',form='nido',tone='rubi',name='Nido',pose='box',hex='#c51b42',desc={es='Canasta de ositos y rosas',en='Two bears and roses',pt='Cesta de ursos e rosas'},finish={es='Rubí',en='Ruby',pt='Rubi'}},
    {id='e4g_nido_rosa',form='nido',tone='rosa',name='Nido',pose='box',hex='#ff7aad',desc={es='Canasta de ositos y rosas',en='Two bears and roses',pt='Cesta de ursos e rosas'},finish={es='Rosa',en='Pink',pt='Rosa'}},
    {id='e4g_nido_uva',form='nido',tone='uva',name='Nido',pose='box',hex='#9051e8',desc={es='Canasta de ositos y rosas',en='Two bears and roses',pt='Cesta de ursos e rosas'},finish={es='Violeta',en='Violet',pt='Violeta'}},
    {id='e4g_nido_azul',form='nido',tone='azul',name='Nido',pose='box',hex='#2158d7',desc={es='Canasta de ositos y rosas',en='Two bears and roses',pt='Cesta de ursos e rosas'},finish={es='Zafiro',en='Sapphire',pt='Safira'}},
    {id='e4g_nido_menta',form='nido',tone='menta',name='Nido',pose='box',hex='#14af91',desc={es='Canasta de ositos y rosas',en='Two bears and roses',pt='Cesta de ursos e rosas'},finish={es='Jade',en='Jade',pt='Jade'}},
    {id='e4g_nido_sol',form='nido',tone='sol',name='Nido',pose='box',hex='#f89438',desc={es='Canasta de ositos y rosas',en='Two bears and roses',pt='Cesta de ursos e rosas'},finish={es='Damasco',en='Apricot',pt='Damasco'}},
    {id='e4g_nido_perla',form='nido',tone='perla',name='Nido',pose='box',hex='#ffeac8',desc={es='Canasta de ositos y rosas',en='Two bears and roses',pt='Cesta de ursos e rosas'},finish={es='Perla',en='Pearl',pt='Pérola'}},
    {id='e4g_nido_noche',form='nido',tone='noche',name='Nido',pose='box',hex='#3d324e',desc={es='Canasta de ositos y rosas',en='Two bears and roses',pt='Cesta de ursos e rosas'},finish={es='Medianoche',en='Midnight',pt='Meia-noite'}},
    {id='e4g_aurora_rubi',form='aurora',tone='rubi',name='Aurora',pose='box',hex='#c51b42',desc={es='Sombrerera de rosas',en='Round rose box',pt='Caixa de rosas'},finish={es='Rubí',en='Ruby',pt='Rubi'}},
    {id='e4g_aurora_rosa',form='aurora',tone='rosa',name='Aurora',pose='box',hex='#ff7aad',desc={es='Sombrerera de rosas',en='Round rose box',pt='Caixa de rosas'},finish={es='Rosa',en='Pink',pt='Rosa'}},
    {id='e4g_aurora_uva',form='aurora',tone='uva',name='Aurora',pose='box',hex='#9051e8',desc={es='Sombrerera de rosas',en='Round rose box',pt='Caixa de rosas'},finish={es='Violeta',en='Violet',pt='Violeta'}},
    {id='e4g_aurora_azul',form='aurora',tone='azul',name='Aurora',pose='box',hex='#2158d7',desc={es='Sombrerera de rosas',en='Round rose box',pt='Caixa de rosas'},finish={es='Zafiro',en='Sapphire',pt='Safira'}},
    {id='e4g_aurora_menta',form='aurora',tone='menta',name='Aurora',pose='box',hex='#14af91',desc={es='Sombrerera de rosas',en='Round rose box',pt='Caixa de rosas'},finish={es='Jade',en='Jade',pt='Jade'}},
    {id='e4g_aurora_sol',form='aurora',tone='sol',name='Aurora',pose='box',hex='#f89438',desc={es='Sombrerera de rosas',en='Round rose box',pt='Caixa de rosas'},finish={es='Damasco',en='Apricot',pt='Damasco'}},
    {id='e4g_aurora_perla',form='aurora',tone='perla',name='Aurora',pose='box',hex='#ffeac8',desc={es='Sombrerera de rosas',en='Round rose box',pt='Caixa de rosas'},finish={es='Perla',en='Pearl',pt='Pérola'}},
    {id='e4g_aurora_noche',form='aurora',tone='noche',name='Aurora',pose='box',hex='#3d324e',desc={es='Sombrerera de rosas',en='Round rose box',pt='Caixa de rosas'},finish={es='Medianoche',en='Midnight',pt='Meia-noite'}},
    {id='e4g_aire_rubi',form='aire',tone='rubi',name='Suspiro',pose='air',hex='#c51b42',desc={es='Globos de corazón',en='Heart balloons',pt='Balões de coração'},finish={es='Rubí',en='Ruby',pt='Rubi'}},
    {id='e4g_aire_rosa',form='aire',tone='rosa',name='Suspiro',pose='air',hex='#ff7aad',desc={es='Globos de corazón',en='Heart balloons',pt='Balões de coração'},finish={es='Rosa',en='Pink',pt='Rosa'}},
    {id='e4g_aire_uva',form='aire',tone='uva',name='Suspiro',pose='air',hex='#9051e8',desc={es='Globos de corazón',en='Heart balloons',pt='Balões de coração'},finish={es='Violeta',en='Violet',pt='Violeta'}},
    {id='e4g_aire_azul',form='aire',tone='azul',name='Suspiro',pose='air',hex='#2158d7',desc={es='Globos de corazón',en='Heart balloons',pt='Balões de coração'},finish={es='Zafiro',en='Sapphire',pt='Safira'}},
    {id='e4g_aire_menta',form='aire',tone='menta',name='Suspiro',pose='air',hex='#14af91',desc={es='Globos de corazón',en='Heart balloons',pt='Balões de coração'},finish={es='Jade',en='Jade',pt='Jade'}},
    {id='e4g_aire_sol',form='aire',tone='sol',name='Suspiro',pose='air',hex='#f89438',desc={es='Globos de corazón',en='Heart balloons',pt='Balões de coração'},finish={es='Damasco',en='Apricot',pt='Damasco'}},
    {id='e4g_aire_perla',form='aire',tone='perla',name='Suspiro',pose='air',hex='#ffeac8',desc={es='Globos de corazón',en='Heart balloons',pt='Balões de coração'},finish={es='Perla',en='Pearl',pt='Pérola'}},
    {id='e4g_aire_noche',form='aire',tone='noche',name='Suspiro',pose='air',hex='#3d324e',desc={es='Globos de corazón',en='Heart balloons',pt='Balões de coração'},finish={es='Medianoche',en='Midnight',pt='Meia-noite'}},
}
GiftById = {}
for _,gift in ipairs(Gifts) do
    assert(not GiftById[gift.id] and Config.poses[gift.pose],gift.id)
    gift.model = gift.model or gift.id
    gift.label = gift.desc[Config.locale] or gift.desc.es
    gift.color = gift.finish[Config.locale] or gift.finish.es
    if not Config.disabled[gift.id] then GiftById[gift.id] = gift end
end
end)
`,"modules/gifts/shared/locale.lua":`E4.module('gifts',function(_ENV)
local labels = {
    es={fresh='Nuevos',classic='Clásicos',open='Colección',use='Usar regalo',stow='Guardar',quit='Cerrar',empty='No tenés regalos disponibles.',missing='El regalo ya no está en tu inventario.',busy='Para usar el regalo, bajate del vehículo y quedate a pie.',loading='No se pudo cargar el regalo.',denied='No tenés acceso a los regalos.',filter='Buscar un regalo',all='Todos',color='Color',held='En mano',key='Guardar regalo',none='Elegí un regalo'},
    en={fresh='New',classic='Classics',open='Collection',use='Hold gift',stow='Put away',quit='Close',empty='No gifts available.',missing='You no longer have this gift.',busy='Stand on foot to use a gift.',loading='Could not load the gift.',denied='You do not have access to gifts.',filter='Find a gift',all='All',color='Colour',held='Holding',key='Put away gift',none='Select a gift'},
    pt={fresh='Novos',classic='Clássicos',open='Coleção',use='Usar presente',stow='Guardar',quit='Fechar',empty='Sem presentes disponíveis.',missing='Você não tem mais este presente.',busy='Fique a pé para usar um presente.',loading='Não foi possível carregar o presente.',denied='Sem acesso aos presentes.',filter='Buscar presente',all='Todos',color='Cor',held='Em mãos',key='Guardar presente',none='Escolha um presente'}
}
Text=labels[Config.locale] or labels.es
end)
`},T={class:"e4-files"},O={class:"pick"},q={for:"e4-file"},I=["label"],J=["value"],N={class:"actions"},F=["aria-label","value"],H={__name:"CoreFiles",props:{wings:Boolean},setup(w){const{lang:C}=R(),r=L(()=>({es:["Elegí un archivo","Configuración general","Productos","Catálogos e idioma","Copiar","Copiado","Copiá el texto seleccionado","Descargar"],en:["Select a file","General settings","Products","Catalogues and language","Copy","Copied","Copy the selected text","Download"],pt:["Escolha um arquivo","Configurações gerais","Produtos","Catálogos e idioma","Copiar","Copiado","Copie o texto selecionado","Baixar"]})[C.value.slice(0,2)]||[]),_=["config.lua","config/positions.lua","bridge/server.lua","bridge/client.lua"],m=w,h=m.wings?[..._,"config/wings.lua","modules/wings/shared/catalog.lua"]:Object.keys(f),P=[_,h.filter(e=>e.startsWith("config/")&&!_.includes(e)),h.filter(e=>e.startsWith("modules/"))],a=p(m.wings?"config/wings.lua":"config.lua"),o=p(null),i=p(4);let g;function l(){clearTimeout(g),i.value=4}j(a,()=>{l(),o.value.scrollTop=o.value.scrollLeft=0}),M(l);async function k(){const e=a.value;l();try{if(await navigator.clipboard.writeText(f[e]),a.value!==e||!o.value)return;i.value=5}catch{if(a.value!==e||!o.value)return;o.value.focus(),o.value.select(),i.value=6}g=setTimeout(l,2400)}function S(){const e=document.createElement("a");e.href=A("/examples/core/1.7.0/"+a.value),e.download=a.value.split("/").pop(),e.click()}return(e,t)=>(d(),c("div",T,[n("div",O,[n("label",q,s(r.value[0]),1),t[1]||(t[1]=n("span",null,"e4-core · 1.7.2",-1)),B(n("select",{id:"e4-file","onUpdate:modelValue":t[0]||(t[0]=u=>a.value=u)},[(d(),c(x,null,v(P,(u,y)=>n("optgroup",{key:y,label:r.value[y+1]},[(d(!0),c(x,null,v(u,b=>(d(),c("option",{key:b,value:b},s(b),9,J))),128))],8,I)),64))],512),[[V,a.value]])]),n("div",N,[n("span",null,"e4-core/"+s(a.value),1),n("button",{type:"button",onClick:k,"aria-live":"polite"},s(r.value[i.value]),1),n("button",{type:"button",onClick:S},s(r.value[7])+" ↓",1)]),n("textarea",{ref_key:"contents",ref:o,"aria-label":a.value,readonly:"",spellcheck:"false",wrap:"off",value:E(f)[a.value]},null,8,F)]))}},Z=z(H,[["__scopeId","data-v-4589b86f"]]);export{Z as C};
