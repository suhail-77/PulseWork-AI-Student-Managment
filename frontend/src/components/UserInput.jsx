import {useState,useEffect} from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const UserInput = () => {
  const [Name, setName] = useState('');
  useEffect(() => {
    console.log(Name);
  }, [Name]);
  return (
    <div className='flex flex-col gap-1.5 w-full max-w-xs'>
        <Label htmlFor='user-name' className='text-xs'>Name</Label>
        <Input id='user-name' type="text" value={Name} onChange = {(e)=> setName(e.target.value)} placeholder='Enter your name' />
    </div>
  )
}

export default UserInput