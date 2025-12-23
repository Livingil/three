const COMMENTS_URL = "https://jsonplaceholder.typicode.com/comments";

interface Comment {
  id: number;
  email: string;
}

const getData = async (url: string): Promise<Comment[]> => {
  const response = await fetch(url);
  return await response.json();
};

getData(COMMENTS_URL).then((data): void => {
  data.forEach((element) => {
    console.log(`ID: ${element.id}`, `Email: ${element.email}`);
  });
});

/**
 * ID: 1, Email: Eliseo...
 * ID: 2, Email: Jayne_Kuhic...
 * ID: 3, Email: Nikita...
 * ID: 4, Email: Lew...
 * ...
 */
