import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const RegisterCard = (props) => {
  return (
    <div className='w-full max-w-sm'>
      <Card>
        <CardHeader className='pb-2'>
          <CardTitle className='text-sm font-semibold'>Student Information</CardTitle>
        </CardHeader>
        <CardContent className='text-xs flex flex-col gap-1 text-muted-foreground'>
          <p><span className='font-medium text-foreground'>Name:</span> {props.Name}</p>
          <p><span className='font-medium text-foreground'>Email:</span> {props.Email}</p>
          <p><span className='font-medium text-foreground'>Age:</span> {props.Age}</p>
          <p><span className='font-medium text-foreground'>Course:</span> {props.course || props.Course}</p>
        </CardContent>
      </Card>
    </div>
  )
}

export default RegisterCard