/* Parsing JSON (JSON.parse()). Converts a JSON-formatted text string into a usable JavaScript object or array. */

const jsonString = '{"name": "Aarav", "age": 28, "isDeveloper": true}';
const userObj = JSON.parse(jsonString);

console.log(userObj.name); // "Aarav"

/* Stringifying Objects (JSON.stringify()). Converts a JavaScript object or array into a JSON string, which is required when sending data to a server or saving to localStorage. */

const userObj2 = { name: "Aarav", age: 28 };
const jsonString2 = JSON.stringify(userObj2);

console.log(jsonString2); // '{"name":"Aarav","age":28}'
console.log(JSON.parse(jsonString2).age); // 28


/* Fetching JSON from an API

When making network requests with the Fetch API, use the response.json() method instead of JSON.parse(). It reads the response stream and parses it directly into a JavaScript object.*/
async function getUserData() {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch('https://fake-json-api.mock.beeceptor.com/users/id=1', {
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} ${response.statusText}`);
    }

    const data = await response.json(); // Automatically parses the JSON response
    console.log(data);
  } catch (error) {
    if (error.name === 'AbortError') {
      console.error('Error fetching JSON: request timed out after 8 seconds.');
    } else if (error.cause?.code === 'UND_ERR_CONNECT_TIMEOUT') {
      console.error('Error fetching JSON: could not connect to the API. Check your internet connection, proxy, firewall, VPN, or DNS settings.');
    } else {
      console.error('Error fetching JSON:', error.message);
    }
  } finally {
    clearTimeout(timeoutId);
  }
}

getUserData();