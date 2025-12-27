import React from 'react'

type Props = {
    title: string;
}
const CustomButton = ({title}: Props) => {
  return (
    <button className='bg-red-600 '>
      {title}
    </button>
  )
}

export default CustomButton
