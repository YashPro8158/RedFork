import React from 'react'

export default function Wishlisht({userwishlist,loginedusername}) {
    return (
        <div>
      <h1>{loginedusername != "" ? `Your Wishlist ${userwishlist.length}` : ""}</h1>

        </div>
    )
}
