import{u as y,o as d,c as p,F as h,z as C,j as n,t as o,h as _,m}from"./framework.C75jy4vn.js";const x=`Config = {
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
`,k=`-- Adaptadores del servidor. Este archivo se puede editar después de publicar.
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
`,N=`-- Integraciones editables de cliente. No otorgan permisos en el servidor.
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
`,D={class:"e4-source"},I={class:"e4-source-tools"},S=["onClick"],B=["onClick"],w=["aria-label","value"],j={__name:"OpenFiles",setup(P){const{lang:g}=y(),s=_(()=>({en:["Settings and commands","Inventory and VIP checks","Notifications and controls","Save file","Copy","Copied","Select and copy"],es:["Ajustes y comandos","Inventario y acceso VIP","Notificaciones y controles","Guardar archivo","Copiar","Copiado","Seleccioná y copiá"],pt:["Configurações e comandos","Inventário e acesso VIP","Notificações e controles","Salvar arquivo","Copiar","Copiado","Selecione e copie"]})[g.value.slice(0,2)]),v=[["config.lua",x],["bridge/server.lua",k],["bridge/client.lua",N]],i=m(""),l=m("");let c;async function b([a,t],e){const r=e.currentTarget.closest("details").querySelector("textarea");l.value="";try{await navigator.clipboard.writeText(t),i.value=a,clearTimeout(c),c=setTimeout(()=>i.value="",1800)}catch{r.focus(),r.select(),l.value=a}}function f([a,t]){const e=document.createElement("a");e.href=URL.createObjectURL(new Blob([t],{type:"text/plain;charset=utf-8"})),e.download=a.split("/").pop(),e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),5e3)}return(a,t)=>(d(),p("div",D,[(d(),p(h,null,C(v,(e,r)=>n("details",{key:e[0]},[n("summary",null,[n("b",null,o(e[0]),1),n("span",null,o(s.value[r]),1)]),n("div",I,[n("span",null,"e4-dragons/"+o(e[0]),1),n("button",{type:"button",onClick:u=>b(e,u)},o(s.value[i.value===e[0]?5:l.value===e[0]?6:4]),9,S),n("button",{type:"button",onClick:u=>f(e)},o(s.value[3])+" ↓",9,B)]),n("textarea",{class:"e4-code","aria-label":e[0],readonly:"",spellcheck:"false",wrap:"off",value:e[1]},null,8,w)])),64))]))}};export{j as _};
