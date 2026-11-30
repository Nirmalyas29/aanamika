import { useEffect, useState } from 'react';
import { api } from '../services/api.js';

/** Approved reviews only. */
export function useReviews(productId) {
  const [reviews, setReviews] = useState([]);
  useEffect(() => {
    let active = true;
    api
      .getReviews(productId)
      .then((data) => active && setReviews(data.reviews))
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [productId]);
  return reviews;
}
