const genders = ['Men','Women','Kids']
const types = ['T-Shirt','Shirt','Jeans','Dress','Jacket','Shorts','Skirt','Sweater']

const products = Array.from({length:100}).map((_,i)=>{
  const gender = genders[i % genders.length]
  const type = types[i % types.length]
  const id = i+1
  const title = `${gender} ${type} #${id}`
  const price = parseFloat((Math.random()*80 + 10).toFixed(2))
  const bgColors = ['FF6B6B','FFD93D','6BCB77','4D96FF','845EC2','FF6FCF']
  const color = bgColors[i % bgColors.length]
  // Use placehold.co which reliably serves images
  const image = `https://placehold.co/400x400/${color}/ffffff/png?text=${encodeURIComponent(title)}`
  return {id, title, price, image, gender}
})

export default products
