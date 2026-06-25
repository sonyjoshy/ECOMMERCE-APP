
import './DescriptionBox.css'

const DescriptionBox = () => {
  return (
    <div className="descriptionbox">
        <div className="descriptionbox-navigator">
            <div className="descriptionbox-nav-box">Description</div>
            <div className="descriptionbox-nav-box fade">Reviews (122)</div>
        </div>
        <div className="descriptionbox-description">
            <p>An e-commerce website is a web-based application designed to facilitate online buying and selling of products. It provides features such as product listing, category-based filtering, detailed product views, shopping cart functionality, and secure checkout. The platform ensures a smooth user experience with responsive design and efficient navigation.</p>
            <p>
                It allows businesses to showcase and sell products online, reaching customers beyond physical locations.
            </p>
        </div>
    </div>
  )
}

export default DescriptionBox