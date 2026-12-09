import { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

function Counter(){
    const [count,setCount] = useState(0);
    useEffect(() => {console.log("Count updated")}, [count])
    return(
        <div className='w-64'>
            <Card>
                <CardHeader className='pb-2 text-center'>
                    <CardTitle className='text-base font-semibold'>Counter App</CardTitle>
                </CardHeader>
                <CardContent className='flex flex-col items-center gap-3'>
                    <p className='text-2xl font-bold'>{count}</p>
                    <div className='flex gap-2 w-full'>
                        <Button className='flex-1' size='sm' onClick={() => setCount(count+1)}>+1</Button>
                        <Button variant='outline' className='flex-1' size='sm' onClick={() => setCount(count-1)}>-1</Button>
                    </div>
                    <Button variant='ghost' size='sm' className='w-full text-xs' onClick={() => setCount(0)}>Reset</Button>
                </CardContent>
            </Card>
        </div>
    )
}
export default Counter;