import SarahAudio from "@/app/AIAudioComponents/sarahAudio"
import KevinAudio from "@/app/AIAudioComponents/kevinAudio"
import MonicaAudio from "@/app/AIAudioComponents/monicaAudio"
import MwangiAudio from "@/app/AIAudioComponents/mwangiAudio"
import { TypingAnimation } from "@/components/ui/typing-animation"

export default function ProComponent() {
  return (
      <div>
        <TypingAnimation className=' flex justify-center max-sm:text-2xl'>Feel free to pour your heart out💓</TypingAnimation>
        <div className=' grid sm:grid-cols-2 gap-4 place-items-center items-center justify-center'>
          <SarahAudio />
          <MwangiAudio />
          <MonicaAudio />
          <KevinAudio />
        </div>
      </div>
    )
}
