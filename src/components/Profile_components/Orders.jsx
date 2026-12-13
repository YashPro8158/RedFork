import React from 'react'

export default function Orders({orders,loginedusername}) {
  return (
    <div>
      <h1>{loginedusername != "" ? `Your orders ${orders.length}` : ""}</h1>
    </div>
  )
}
