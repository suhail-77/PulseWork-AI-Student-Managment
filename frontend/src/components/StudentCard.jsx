import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const StudentCard = (props) => {
  return (
    <div className='w-44'>
      <Card>
        <CardHeader className='pb-2'>
          <CardTitle className='text-sm font-semibold'>{props.Name}</CardTitle>
        </CardHeader>
        <CardContent className='text-xs text-muted-foreground flex flex-col gap-1'>
          <p>Roll No: {props.RollNo}</p>
          <p>Course: {props.Course}</p>
        </CardContent>
      </Card>
    </div>
  )
}

export default StudentCard