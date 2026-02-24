import{j as s}from"./jsx-runtime-u17CrQMm.js";const o=({texto:t="",carregando:n=!1})=>s.jsxs("div",{style:{display:"flex",gap:"8px",alignItems:"center",fontFamily:"sans-serif"},children:[s.jsx("input",{type:"text",value:t,placeholder:"Digite para buscar...",readOnly:!0,style:{padding:"8px",borderRadius:"4px",border:"1px solid #ccc"}}),n&&s.jsx("span",{children:"⏳ Buscando..."})]});o.__docgenInfo={description:"",methods:[],displayName:"CampoBusca",props:{texto:{defaultValue:{value:"''",computed:!1},required:!1},carregando:{defaultValue:{value:"false",computed:!1},required:!1}}};const d={title:"Campo/Busca",component:o},e={args:{texto:"",carregando:!1}},a={args:{texto:"...",carregando:!1}},r={args:{texto:"Buscando...",carregando:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    texto: '',
    carregando: false
  }
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    texto: '...',
    carregando: false
  }
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    texto: 'Buscando...',
    carregando: true
  }
}`,...r.parameters?.docs?.source}}};const p=["Vazio","Digitando","Buscando"];export{r as Buscando,a as Digitando,e as Vazio,p as __namedExportsOrder,d as default};
