export const IMAGE_BUCKET = "https://s3.nasaj.be/colruyt-data/";

// The scraper saves new photos once a night, until then this is Colruyt's own photo.
// A product without a photo has the address of a picture we can't reach.
export const PRODUCT_IMAGES = `
  CASE WHEN saved.source_url IS NULL
       THEN nullif(p.square_image, 'https://ecgproductsvc.colruyt.int/noPicForArticle_5.jpg')
       ELSE '${IMAGE_BUCKET}' || saved.original_key -- null: the photo no longer exists
  END AS image,
  '${IMAGE_BUCKET}' || saved.cutout_key AS cutout`;

export const SAVED_IMAGES = `
  LEFT JOIN products.image saved ON saved.source_url = p.square_image`;
