import Sarah from '@/app/AIVideoComponents/sarah'
import Mwangi from '@/app/AIVideoComponents/mwangi'
import Monica from '@/app/AIVideoComponents/monica'
import Kevin from '@/app/AIVideoComponents/kevin'
import { TypingAnimation } from '@/components/ui/typing-animation'

export default function LiveSession() {
  return (
    <div>
      <TypingAnimation className=' flex justify-center max-sm:text-2xl'>Feel free to pour your heart out💓</TypingAnimation>
      <div className=' grid sm:grid-cols-2 gap-4 place-items-center items-center justify-center'>
        <Sarah />
        <Mwangi />
        <Monica />
        <Kevin />
      </div>
    </div>
  )
}
