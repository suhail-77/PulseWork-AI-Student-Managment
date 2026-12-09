import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import studentSchema from '../lib/studentSchema'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Label } from './ui/label'

const StudentForm = ({ addOn }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(studentSchema) })

  const submit = (data) => {
    addOn(data)
    reset()
  }
  return (
    <div className="w-full max-w-sm">
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold">Register Student</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(submit)} className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <Label htmlFor="name">Name</Label>
              <Input id="name" {...register("Name")} placeholder="Name" />
              {errors.Name && <p className="text-xs text-red-500">{errors.Name.message}</p>}
            </div>

            <div className="flex flex-col gap-1">
              <Label htmlFor="email">Email</Label>
              <Input id="email" {...register("Email")} placeholder="Email" type="email" />
              {errors.Email && <p className="text-xs text-red-500">{errors.Email.message}</p>}
            </div>

            <div className="flex flex-col gap-1">
              <Label htmlFor="age">Age</Label>
              <Input id="age" {...register("Age")} placeholder="Age" type="number" />
              {errors.Age && <p className="text-xs text-red-500">{errors.Age.message}</p>}
            </div>

            <div className="flex flex-col gap-1">
              <Label htmlFor="course">Course</Label>
              <select
                id="course"
                {...register("course")}
                className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <option value="MERN">MERN</option>
                <option value="C++">C++</option>
                <option value="PYTHON">PYTHON</option>
                <option value="JAVA">JAVA</option>
              </select>
              {errors.course && <p className="text-xs text-red-500">{errors.course.message}</p>}
            </div>

            <Button type="submit" className="w-full mt-2">Submit</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default StudentForm