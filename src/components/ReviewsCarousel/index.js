// Write your code here
import {Component} from 'react'
import './index.css'

const leftArrowImg =
  'https://assets.ccbp.in/frontend/react-js/left-arrow-img.png'
const rightArrowImg =
  'https://assets.ccbp.in/frontend/react-js/right-arrow-img.png'

class ReviewsCarousel extends Component {
  state = {
    currentIndex: 0,
  }

  onClickLeftArrow = () => {
    this.setState(prevState => {
      if (prevState.currentIndex > 0) {
        return {currentIndex: prevState.currentIndex - 1}
      }
      return null
    })
  }

  onClickRightArrow = () => {
    const {reviewsList} = this.props
    this.setState(prevState => {
      if (prevState.currentIndex < reviewsList.length - 1) {
        return {currentIndex: prevState.currentIndex + 1}
      }
      return null
    })
  }

  render() {
    const {reviewsList} = this.props
    const {currentIndex} = this.state
    const currentReview = reviewsList[currentIndex]
    const {imgUrl, username, companyName, description} = currentReview

    return (
      <div className="carousel-container">
        <h1 className="carousel-heading">Reviews</h1>
        <div className="review-card">
          <button
            type="button"
            data-testid="leftArrow"
            className="arrow-button"
            onClick={this.onClickLeftArrow}
          >
            <img src={leftArrowImg} alt="left arrow" className="arrow-icon" />
          </button>

          <div className="review-content">
            <img src={imgUrl} alt={username} className="user-image" />
            <p className="user-name">{username}</p>
            <p className="user-company">{companyName}</p>
            <p className="user-description">{description}</p>
          </div>

          <button
            type="button"
            data-testid="rightArrow"
            className="arrow-button"
            onClick={this.onClickRightArrow}
          >
            <img src={rightArrowImg} alt="right arrow" className="arrow-icon" />
          </button>
        </div>
      </div>
    )
  }
}

export default ReviewsCarousel
