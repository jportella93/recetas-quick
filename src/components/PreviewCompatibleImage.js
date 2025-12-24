import React from 'react'
import PropTypes from 'prop-types'

const PreviewCompatibleImage = ({ imageInfo }) => {
  const imageStyle = { borderRadius: '5px' }
  const { alt = '', childImageSharp, image } = imageInfo

  // Gatsby v2 starters often provided `childImageSharp`/`fluid` here.
  // For portfolio/demo deployments we fall back to plain <img> to avoid
  // tight coupling to specific image plugins/pipelines.
  const fallbackImage =
    image && typeof image === 'object' && typeof image.toString === 'function'
      ? image.toString()
      : null

  const src =
    (typeof image === 'string' && image) ||
    (typeof childImageSharp === 'string' && childImageSharp) ||
    (image && typeof image === 'object' && image.publicURL) ||
    (image && typeof image === 'object' && image.url) ||
    fallbackImage

  if (!src) return null

  return <img style={imageStyle} src={src} alt={alt} />
}

PreviewCompatibleImage.propTypes = {
  imageInfo: PropTypes.shape({
    alt: PropTypes.string,
    childImageSharp: PropTypes.object,
    image: PropTypes.oneOfType([PropTypes.object, PropTypes.string]).isRequired,
    style: PropTypes.object,
  }).isRequired,
}

export default PreviewCompatibleImage
