import { codes } from "./data"

const filteredCategories = codes.filter(item => item.category)

export const categories = filteredCategories.map(props => {
  return {id : crypto.randomUUID() , ...props}
})