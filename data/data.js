import { cafeCodes } from "./code/cafeCodes"
import { progressBarCodes } from "./code/progressCodes"

const datas = [
  {category : "progress-bar" , text : "Progress bar" , codes : progressBarCodes},
  {category : "cafe" , text : "Cafe" , codes : cafeCodes},
]


export const codes = datas.map(props => {
  return {id : crypto.randomUUID() , ...props}
})
