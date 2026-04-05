import { useForm } from 'react-hook-form'

const Forms = () => {
  const { register, handleSubmit } = useForm()

  const onSubmit = (data) => {
    console.log(data);
    
    console.log(typeof(data.name))
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("name",{required:true})} placeholder="Enter name" />
      <input {...register("email")} placeholder="Enter email" />
      <select {...register("category")}>
        <option value="">select</option>
        <option value="cat-a">category 1</option>
        <option value="cat-b">category 2</option>
      </select>
      <button type="submit">Submit</button>
    </form>
  )
}

export default Forms