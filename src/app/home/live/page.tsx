import Sarah from '@/app/AIVideoComponents/sarah'
import Mwangi from '@/app/AIVideoComponents/mwangi'
import Monica from '@/app/AIVideoComponents/monica'
import Kevin from '@/app/AIVideoComponents/kevin'

export default function LiveSession() {
  return (
    <div className=' grid sm:grid-cols-2 gap-4 place-items-center items-center justify-center'>
      <Sarah />
      <Mwangi />
      <Monica />
      <Kevin />
    </div>
  )
}
