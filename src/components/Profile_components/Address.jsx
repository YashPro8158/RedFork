import React from 'react'

export default function Address({ address, loginedusername }) {
  return (
    <div>
      <h1>{loginedusername != "" ? `Your Address ${address.length}` : ""}</h1>

    </div>
  )
}
