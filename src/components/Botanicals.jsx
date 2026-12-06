import featherA from '../assets/feather-a.webp'
import featherB from '../assets/feather-b.webp'
import carnationA from '../assets/carnation-a.webp'
import carnationB from '../assets/carnation-b.webp'
import gypsophila from '../assets/gypsophila.webp'
import petal1 from '../assets/petal-1.webp'
import petal2 from '../assets/petal-2.webp'
import petal3 from '../assets/petal-3.webp'
import './Botanicals.css'

// The flowers and feathers around the envelope. All purely decorative: empty alt text,
// hidden from screen readers, never interactive.
//
// Everything is positioned as a percentage of the envelope's width (see Botanicals.css),
// so the arrangement scales with the screen. Two layers:
//   back  = sits behind the envelope (feathers, baby's breath), stems tucked under the paper
//   front = sits on top of the envelope's corners (carnations)
// plus loose petals on the velvet.

const Img = ({ src, className, w, h }) => (
  <img className={`botanical ${className}`} src={src} width={w} height={h} alt="" decoding="async" draggable="false" />
)

export function BotanicalsBack() {
  return (
    <div className="botanicals botanicals--back" aria-hidden="true">
      <Img src={gypsophila} className="botanical--gyp-a" w="620" h="509" />
      <Img src={featherA} className="botanical--feather-a" w="351" h="640" />
      <Img src={featherB} className="botanical--feather-b" w="325" h="520" />
    </div>
  )
}

export function BotanicalsFront() {
  return (
    <div className="botanicals botanicals--front" aria-hidden="true">
      <Img src={carnationA} className="botanical--carnation-a" w="480" h="471" />
      <Img src={carnationB} className="botanical--carnation-b" w="480" h="521" />
    </div>
  )
}

export function Petals() {
  return (
    <div className="botanicals botanicals--petals" aria-hidden="true">
      <Img src={petal1} className="botanical--petal-a" w="200" h="220" />
      <Img src={petal2} className="botanical--petal-b" w="200" h="184" />
      <Img src={petal3} className="botanical--petal-c" w="200" h="184" />
    </div>
  )
}
