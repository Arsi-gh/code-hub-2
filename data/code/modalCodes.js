const datas = [
  {isTitle : false , idTag : "" , title : "Modal layout ( Mobile )" , code : categoryNav , desc : "only for mobile"},
  {isTitle : false , idTag : "" , title : "Search modal layout ( Mobile )" , code : categoryBtn , desc : "only for mobile" },
  {isTitle : false , idTag : "" , title : "Pop up modal" , code : categoryFnOne , desc : "for all devices"},
  {isTitle : false , idTag : "" , title : "Search modal layout" , code : categoryBtn , desc : "for all devices" },
  {isTitle : false , idTag : "" , title : "Category button function two" , code : categoryFnTwo},
  {isTitle : false , idTag : "" , title : "Menu Item" , code : menuItem},
]

export const modals = datas.map(props => {
  return {id : crypto.randomUUID() , ...props}
})