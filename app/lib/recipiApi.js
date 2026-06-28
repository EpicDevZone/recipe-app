const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

const getRecipeAllCategory = async () => {
  const res = await fetch(`${BASE_URL}/categories.php`, {
    next: { revalidate: 86400 },
  });
  const data = await res.json();

  return data;
};

const getRecipeDetail = async (id) => {
  const data = await getRecipeAllCategory();
  return data.categories.find(
    (category) => category.idCategory === String(id)
  );
};

export { getRecipeAllCategory, getRecipeDetail };
