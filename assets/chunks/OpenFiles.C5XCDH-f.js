import{u as y,o as u,c as p,F as h,B as _,j as n,t,h as C,p as m}from"./framework.Pr1C91_8.js";const x=`Config = {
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
`,B={class:"e4-source"},D=["open"],I={class:"e4-source-tools"},S=["onClick"],w=["onClick"],P=["aria-label","value"],E={__name:"OpenFiles",setup(V){const{lang:g}=y(),s=C(()=>({en:["Settings and commands","Inventory and VIP checks","Notifications and controls","Save file","Copy","Copied","Select and copy"],es:["Ajustes y comandos","Inventario y acceso VIP","Notificaciones y controles","Guardar archivo","Copiar","Copiado","Seleccioná y copiá"],pt:["Configurações e comandos","Inventário e acesso VIP","Notificações e controles","Salvar arquivo","Copiar","Copiado","Selecione e copie"]})[g.value.slice(0,2)]),v=[["config.lua",x],["bridge/server.lua",k],["bridge/client.lua",N]],i=m(""),l=m("");let c;async function b([a,r],e){const o=e.currentTarget.closest("details").querySelector("textarea");l.value="";try{await navigator.clipboard.writeText(r),i.value=a,clearTimeout(c),c=setTimeout(()=>i.value="",1800)}catch{o.focus(),o.select(),l.value=a}}function f([a,r]){const e=document.createElement("a");e.href=URL.createObjectURL(new Blob([r],{type:"text/plain;charset=utf-8"})),e.download=a.split("/").pop(),e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),5e3)}return(a,r)=>(u(),p("div",B,[(u(),p(h,null,_(v,(e,o)=>n("details",{key:e[0],open:o===0},[n("summary",null,[n("b",null,t(e[0]),1),n("span",null,t(s.value[o]),1)]),n("div",I,[n("span",null,"e4-dragons/"+t(e[0]),1),n("button",{type:"button",onClick:d=>b(e,d)},t(s.value[i.value===e[0]?5:l.value===e[0]?6:4]),9,S),n("button",{type:"button",onClick:d=>f(e)},t(s.value[3])+" ↓",9,w)]),n("textarea",{class:"e4-code","aria-label":e[0],readonly:"",spellcheck:"false",wrap:"off",value:e[1]},null,8,P)],8,D)),64))]))}};export{E as _};
