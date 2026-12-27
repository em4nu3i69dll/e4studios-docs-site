import{u as B,o as c,c as u,F as N,z as x,j as o,t as r,k as I,h as p,m as v}from"./framework.CF-VHtPZ.js";const S=`-- Archivo editable del cliente. La propiedad y los permisos se validan en el servidor.
ButterflyBridge = {}

-- Hook opcional. Recibe el ítem local equipado o nil al guardarlo.
function ButterflyBridge.onChange(itemName, label)
end

-- Devolvé true para indicar que ya mostraste el error con tu interfaz.
function ButterflyBridge.notify(message)
    return false
end
`,P=`-- Archivo abierto para integrar un inventario propio o permisos VIP.
ButterflyBridge = {}

-- Solo inventory = 'custom'. Registrá un callback de uso en el servidor de tu
-- inventario. Pasá el ID del jugador a onUse y devolvé true al registrarlo.
function ButterflyBridge.registerItem(itemName, onUse)
    return false
end

-- Con custom, devolvé true únicamente si ese jugador conserva el ítem.
function ButterflyBridge.hasItem(src, itemName)
    return false
end

-- Usado solo al activar IsVIP con provider = 'custom' o 'both'.
function ButterflyBridge.isVIP(src, itemName)
    return false
end

-- Integración opcional de servidor. Se llama al cambiar de estado.
-- itemName y previous son nombres de ítem o nil. reason distingue el motivo.
function ButterflyBridge.onChange(src, itemName, previous, reason)
end
`,k=`-- Configuración de E4 Butterfly. Reiniciá este recurso al modificarla.
Config = {
    framework = 'auto', -- auto | qb | qbox | esx | standalone
    inventory = 'auto', -- auto | ox | qb | esx | custom | none
    customResource = '', -- Con custom, editá también bridge/server.lua.

    -- Sin inventario, elegí framework 'standalone' e inventory 'none'.
    command = 'butterfly',         -- /butterfly 1 ... /butterfly 50
    stowCommand = 'guardarbutterfly',
    standaloneAce = false,         -- O un permiso ACE como 'e4butterfly.demo'.
    IsVIP = false,
    vip = { provider = 'ace', ace = 'e4butterfly.vip' }, -- ace | custom | both
    recheckMs = 3000,              -- Propiedad del ítem. Solo con auras activas.
    cooldownMs = 400,

    -- El juego reproduce los aleteos y las órbitas entre las revisiones.
    distance = 26.0,               -- Distancia para ver a otros jugadores, en metros.
    maxOthers = 8,                 -- La propia se reserva aparte. Cero permite solo la propia.
    reviewMs = 450,                -- Revisión de distancia, personaje y anclaje.
    height = 0.0,                  -- Desplazamiento vertical común en metros.
    vehicle = 'follow',            -- follow | roof | hide. En moto, follow y roof siguen al piloto.
    seatedHeight = 0.16,           -- Corrección vertical al sentarse.
    hideFirstPerson = false,       -- Afecta solo al jugador local.
    reportErrors = true,           -- Errores de carga en F8.
}
`,E=`-- El orden coincide con e4bf_01 ... e4bf_50. Podés editar id y label.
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
`,w=`-- Integraciones editables de cliente. No otorgan permisos en el servidor.
DragonBridge = {}

-- Devolvé true si tu interfaz ya mostró el mensaje.
function DragonBridge.notify(text)
    return false
end

-- Se ejecuta al abrir la rueda, nunca por fotograma.
function DragonBridge.canOpenWheel(isCatalogue)
    -- return not LocalPlayer.state.handcuffed
    return true
end

-- Se llama al equipar, cambiar o guardar el dragón local. Sin coordenadas de red.
function DragonBridge.onChange(itemName, label)
    -- if itemName then print(label) end
end

-- Ejemplos de textos disponibles en la tabla messages de config.lua
-- denied = 'No tenés permiso para usar este dragón.',
-- loading = 'No se pudo cargar el modelo.',
-- clip = 'No se pudo iniciar el gesto.',
-- space = 'Necesitás más espacio.',
-- first = 'Equipá un dragón para abrir la rueda.',
-- wait = 'Esperá un instante para otro truco.',
`,D=`-- Adaptadores del servidor. Este archivo se puede editar después de publicar.
DragonBridge = {}

-- Solo para Config.inventory = 'custom'. Registrá cada nombre en tu inventario
-- y pasá a onUse el ID de servidor confirmado al usarlo. No uses un evento de red.
function DragonBridge.registerItem(itemName, onUse)
    -- Devolvé true al confirmar el registro.
    return false
end

function DragonBridge.hasItem(src, itemName)
    -- Devolvé true solo si el jugador conserva el ítem.
    return false
end

-- Para provider = 'custom' o 'both'. Consultá tu sistema VIP en el servidor.
function DragonBridge.isVIP(src, itemName)
    return false
end
`,A=`Config = {
    -- Con ox_inventory elegí 'ox', también con QB, Qbox o ESX.
    -- Para usar comandos sin inventario elegí 'standalone' y 'none'.
    framework = 'auto',      -- auto | qb | qbox | esx | standalone
    inventory = 'auto',      -- auto | ox | qb | esx | custom | none
    customResource = '',     -- Solo para 'custom'. Ver bridge/server.lua.

    IsVIP = false,
    vip = {
        provider = 'ace',    -- ace | custom | both
        ace = 'e4dragons.vip',
    },

    command = 'dragon',
    stowCommand = 'guardardragon',
    standaloneAce = false,   -- Permiso ACE opcional para el modo standalone.

    wheel = {
        enabled = true,
        key = 'M',
        command = 'ruedadragon',
        gallery = 'dragones',
        backpack = true,     -- Acceso a Chibi Crew si está disponible.
    },

    messages = {},           -- Textos opcionales. Ver bridge/client.lua.
}
`,j=`-- Integraciones editables de cliente. No otorgan permisos en el servidor.
FairyBridge = {}

-- Devolvé true si tu interfaz ya mostró el mensaje.
function FairyBridge.notify(text)
    return false
end

-- Se ejecuta al abrir la rueda, nunca por fotograma.
function FairyBridge.canOpenWheel(isCatalogue)
    -- return not LocalPlayer.state.handcuffed
    return true
end

-- Se llama al equipar, cambiar o guardar el hada local. Sin coordenadas de red.
function FairyBridge.onChange(itemName, label)
    -- if itemName then print(label) end
end

-- Ejemplos de textos disponibles en la tabla messages de config.lua
-- denied = 'No tenés permiso para usar esta hada.',
-- loading = 'No se pudo cargar el modelo.',
-- clip = 'No se pudo iniciar el gesto.',
-- space = 'Necesitás más espacio.',
-- first = 'Equipá un hada para abrir la rueda.',
-- wait = 'Esperá un instante para otro truco.',
`,q=`-- Adaptadores del servidor. Este archivo se puede editar después de publicar.
FairyBridge = {}

-- Solo para Config.inventory = 'custom'. Registrá cada nombre en tu inventario
-- y pasá a onUse el ID de servidor confirmado al usarlo. No uses un evento de red.
function FairyBridge.registerItem(itemName, onUse)
    -- Devolvé true al confirmar el registro.
    return false
end

function FairyBridge.hasItem(src, itemName)
    -- Devolvé true solo si el jugador conserva el ítem.
    return false
end

-- Para provider = 'custom' o 'both'. Consultá tu sistema VIP en el servidor.
function FairyBridge.isVIP(src, itemName)
    return false
end
`,V=`Config = {
    -- Con ox_inventory elegí 'ox', también con QB, Qbox o ESX.
    -- Para usar comandos sin inventario elegí 'standalone' y 'none'.
    framework = 'auto',      -- auto | qb | qbox | esx | standalone
    inventory = 'auto',      -- auto | ox | qb | esx | custom | none
    customResource = '',     -- Solo para 'custom'. Ver bridge/server.lua.

    IsVIP = false,
    vip = {
        provider = 'ace',    -- ace | custom | both
        ace = 'e4fairies.vip',
    },

    command = 'hada',
    stowCommand = 'guardarhada',
    standaloneAce = false,   -- Permiso ACE opcional para el modo standalone.

    wheel = {
        enabled = true,
        key = 'K',
        command = 'ruedahada',
        gallery = 'hadas',
        backpack = true,     -- Acceso a Chibi Crew si está disponible.
    },

    messages = {},           -- Textos opcionales. Ver bridge/client.lua.
}
`,R={class:"e4-source"},F={class:"e4-source-tools"},L=["onClick"],U=["onClick"],O=["aria-label","value"],T={__name:"OpenFiles",props:{product:{type:String,required:!0}},setup(m){const t=m,_=Object.assign({"../butterfly/files/bridge/client.lua":S,"../butterfly/files/bridge/server.lua":P,"../butterfly/files/config.lua":k,"../butterfly/files/shared/catalog.lua":E,"../dragons/files/bridge/client.lua":w,"../dragons/files/bridge/server.lua":D,"../dragons/files/config.lua":A,"../fairies/files/bridge/client.lua":j,"../fairies/files/bridge/server.lua":q,"../fairies/files/config.lua":V}),{lang:b}=B(),s=p(()=>({en:["Settings and commands","Inventory and VIP checks","Notifications and controls","Save file","Copy","Copied","Select and copy"],es:["Ajustes y comandos","Inventario y acceso VIP","Notificaciones y controles","Guardar archivo","Copiar","Copiado","Seleccioná y copiá"],pt:["Configurações e comandos","Inventário e acesso VIP","Notificações e controles","Salvar arquivo","Copiar","Copiado","Selecione e copie"]})[b.value.slice(0,2)]),y=p(()=>{const n=["config.lua","bridge/server.lua","bridge/client.lua"];return t.product==="butterfly"&&n.push("shared/catalog.lua"),n.map(a=>{const e=_["../"+t.product+"/files/"+a];if(!e)throw new Error("Missing editable file "+t.product+"/"+a);return[a,e]})}),l=v(""),d=v("");let f;async function h([n,a],e){const i=e.currentTarget.closest("details").querySelector("textarea");d.value="";try{await navigator.clipboard.writeText(a),l.value=n,clearTimeout(f),f=setTimeout(()=>l.value="",1800)}catch{i.focus(),i.select(),d.value=n}}function C([n,a]){const e=document.createElement("a");e.href=URL.createObjectURL(new Blob([a],{type:"text/plain;charset=utf-8"})),e.download=n.split("/").pop(),e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),5e3)}return(n,a)=>(c(),u("div",R,[(c(!0),u(N,null,x(y.value,(e,i)=>(c(),u("details",{key:e[0]},[o("summary",null,[o("b",null,r(e[0]),1),o("span",null,r(i<3?s.value[i]:{es:"Catálogo de auras",en:"Aura catalogue",pt:"Catálogo de auras"}[I(b).slice(0,2)]),1)]),o("div",F,[o("span",null,"e4-"+r(m.product)+"/"+r(e[0]),1),o("button",{type:"button",onClick:g=>h(e,g)},r(s.value[l.value===e[0]?5:d.value===e[0]?6:4]),9,L),o("button",{type:"button",onClick:g=>C(e)},r(s.value[3])+" ↓",9,U)]),o("textarea",{class:"e4-code","aria-label":e[0],readonly:"",spellcheck:"false",wrap:"off",value:e[1]},null,8,O)]))),128))]))}};export{T as _};
