import i1 from '../assets/footer/Image.png'
import i2 from '../assets/footer/Image-1.png'
import i3 from '../assets/footer/Image-2.png'

function Footer() {
  return (
    <img
      className="foot"
      src={i1}
      srcSet={`${i3} 263w, ${i2} 640w, ${i1} 1120w`}
      sizes="100vw"
      alt="Our Blooms floral arrangement"
    />
  )
}

export default Footer

