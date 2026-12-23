const BASE_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const Route = {
  GET_DATA: '/data',
  SEND_DATA: '',
};

const Method = {
  GET: 'GET',
  POST: 'POST',
};

const request = async (route, method, body) => {
  const response = await fetch(`${BASE_URL}${route}`, { method, body });

  if (!response.ok) {
    throw new Error('Ошибка запроса');
  }

  return response;
};

const getData = async () => {
  const response = await request(Route.GET_DATA, Method.GET);
  return response.json();
};

const sendData = (body) => request(Route.SEND_DATA, Method.POST, body);

export { getData, sendData };
