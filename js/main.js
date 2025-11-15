function getUniqueWords(text) {
  return new Set(text.toLowerCase().split(/\s+/));
}
const text1 = "Hello world hello JS js world";
const uniqueWords = getUniqueWords(text1);
document.getElementById('unique-words-result').textContent = [...uniqueWords].join(', ');

function wordFrequency(text) {
  const words = text.toLowerCase().split(/\s+/);
  const map = new Map();
  words.forEach(word => map.set(word, (map.get(word) || 0) + 1));
  return map;
}
const text2 = "apple banana apple orange banana apple";
const freqMap = wordFrequency(text2);
document.getElementById('word-frequency-result').textContent = 
  [...freqMap.entries()].map(([word, count]) => `${word}: ${count}`).join(', ');

function getMutualFriends(friendsA, friendsB) {
  return new Set([...new Set(friendsA)].filter(f => new Set(friendsB).has(f)));
}
const userA = ["Olya", "Max", "Ivan", "Kate"];
const userB = ["Ivan", "Kate", "Oleh"];
const mutual = getMutualFriends(userA, userB);
document.getElementById('mutual-friends-result').textContent = [...mutual].join(', ');

function getUniqueNames(users) {
  return [...new Set(users.map(u => u.name))];
}
const users = [
  { name: "Anna" },
  { name: "Max" },
  { name: "Anna" },
  { name: "Olga" },
];
const uniqueNames = getUniqueNames(users);
document.getElementById('unique-names-result').textContent = uniqueNames.join(', ');

const phoneBook = new Map();
function addContact(name, phone) {
  if (!phoneBook.has(name)) phoneBook.set(name, []);
  phoneBook.get(name).push(phone);
}
function getPhones(name) {
  return phoneBook.get(name) || [];
}
function getAllContacts() {
  return phoneBook;
}

addContact("Oleh", "123-45-67");
addContact("Oleh", "987-65-43");
addContact("Anna", "555-55-55");

const phoneDiv = document.getElementById('phonebook-result');
for (let [name, phones] of getAllContacts()) {
  const p = document.createElement('p');
  p.textContent = `${name}: ${phones.join(', ')}`;
  phoneDiv.appendChild(p);
}
