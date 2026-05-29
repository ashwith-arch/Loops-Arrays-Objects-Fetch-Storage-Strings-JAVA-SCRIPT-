// ------------loops-----------

// 1

const nested = [1, [2, [3, [4, [5]]]]];

function flattenDeep(arr) {

    let stack = [...arr];
    let result = [];

    while (stack.length > 0) {

        let value = stack.pop();

        if (Array.isArray(value)) {

            for (let i = 0; i < value.length; i++) {
                stack.push(value[i]);
            }

        } else {
            result.push(value);
        }
    }

    return result.reverse();
}

console.log(flattenDeep(nested));



// 2

function spiralMatrix(n) {

    let arr = [];

   
    for (let i = 0; i < n; i++) {
        arr[i] = [];
    }

    let num = 1;

    let top = 0;
    let bottom = n - 1;
    let left = 0;
    let right = n - 1;

    while (num <= n * n) {

       
        for (let i = left; i <= right; i++) {
            arr[top][i] = num++;
        }
        top++;

      
        for (let i = top; i <= bottom; i++) {
            arr[i][right] = num++;
        }
        right--;

       
        for (let i = right; i >= left; i--) {
            arr[bottom][i] = num++;
        }
        bottom--;

      
        for (let i = bottom; i >= top; i--) {
            arr[i][left] = num++;
        }
        left++;
    }

    return arr;
}

console.log(spiralMatrix(3));



// 3


const ids = [1, 2, 3, 4, 5];

async function getUsers() {

    for (const id of ids) {

        const response = await fetch(
            `https://jsonplaceholder.typicode.com/users/${id}`
        );

        const data = await response.json();

        console.log(data);
    }
}

getUsers();

// ------------------Arrays-------------


const people = [
  { name: 'Ali', city: 'HYD' },
  { name: 'Sara', city: 'MUM' },
  { name: 'Raj', city: 'HYD' },
];

function groupBy(arr, key) {

    let result = {};

    for (let item of arr) {

        let value = item[key];

     
        if (!result[value]) {
            result[value] = [];
        }

        
        result[value].push(item);
    }

    return result;
}

console.log(groupBy(people, 'city'));

// 2
function subarraySum(arr, k) {

    let map = new Map();

    map.set(0, [-1]);

    let sum = 0;
    let result = [];

    for (let i = 0; i < arr.length; i++) {

        sum += arr[i];

        let needed = sum - k;

    
        if (map.has(needed)) {

            let indexes = map.get(needed);

            for (let start of indexes) {

                result.push(arr.slice(start + 1, i + 1));
            }
        }

    
        if (!map.has(sum)) {
            map.set(sum, []);
        }

        map.get(sum).push(i);
    }

    return result;
}

console.log(subarraySum([1, 2, 3, 0, 3], 3));

// 3

Array.prototype.myReduce = function(fn, init) {

    let arr = this;
    let acc;
    let start = 0;

   
    if (init !== undefined) {
        acc = init;
    } else {

               while (start < arr.length && !(start in arr)) {
            start++;
        }
     
        if (start >= arr.length) {
            throw new TypeError("Reduce of empty array");
        }

        acc = arr[start];
        start++;
    }

    for (let i = start; i < arr.length; i++) {

      
        if (i in arr) {
            acc = fn(acc, arr[i], i, arr);
        }
    }

    return acc;
};

// ------------------objects---------


// 1

function deepClone(obj, map = new WeakMap()) {

   
    if (obj === null || typeof obj !== "object") {
        return obj;
    }


    if (map.has(obj)) {
        return map.get(obj);
    }

    
    if (obj instanceof Date) {
        return new Date(obj);
    }

   
    if (Array.isArray(obj)) {

        let arr = [];

        map.set(obj, arr);

        for (let item of obj) {
            arr.push(deepClone(item, map));
        }

        return arr;
    }

   
    if (obj instanceof Set) {

        let set = new Set();

        map.set(obj, set);

        for (let item of obj) {
            set.add(deepClone(item, map));
        }

        return set;
    }

  
    if (obj instanceof Map) {

        let newMap = new Map();

        map.set(obj, newMap);

        for (let [key, value] of obj) {
            newMap.set(
                deepClone(key, map),
                deepClone(value, map)
            );
        }

        return newMap;
    }


    let clonedObj = {};

    map.set(obj, clonedObj);

    for (let key in obj) {
        clonedObj[key] = deepClone(obj[key], map);
    }

    return clonedObj;
}

// 2

function flatten(obj, parent = "", result = {}) {

    for (let key in obj) {

        let newKey = parent
            ? parent + "." + key
            : key;

       
        if (
            typeof obj[key] === "object" &&
            obj[key] !== null
        ) {

            flatten(obj[key], newKey, result);

        } else {

            result[newKey] = obj[key];
        }
    }

    return result;
}

// ----------fetch apis-----------

async function fetchWithRetry(url, options = {}) {

    let retries = options.retries || 3;

    let delay = 500;

    for (let i = 0; i < retries; i++) {

        try {

            let response = await fetch(url);

           
            if (!response.ok) {
                throw new Error("Request Failed");
            }

            return await response.json();

        } catch (error) {

        
            if (i === retries - 1) {
                throw error;
            }

            console.log(
                `Retry ${i + 1} failed. Waiting ${delay}ms`
            );

           
            await new Promise((resolve) =>
                setTimeout(resolve, delay)
            );

          
            delay *= 2;
        }
    }
}



// 2

function fetchWithTimeout(url, ms) {

    return Promise.race([

        
        fetch(url),

        
        new Promise((_, reject) => {

            setTimeout(() => {
                reject(new Error("Request timed out"));
            }, ms);

        })

    ]);
}


// 3
async function fetchAllPages(url) {

    let allData = [];
    let page = 1;
    let totalPages = 1;

    while (page <= totalPages) {

        let response = await fetch(
            `${url}?page=${page}`
        );

        let result = await response.json();

        
        allData.push(...result.data);

       
        totalPages = result.total_pages;

        page++;
    }

    return allData;
}

// 6. Local / Session Storage

const storage = {

    setItem(key, value, ttl) {

        const data = {
            value: value,
            expiry: Date.now() + ttl
        };

        localStorage.setItem(
            key,
            JSON.stringify(data)
        );
    },

    getItem(key) {

        const item = localStorage.getItem(key);

      
        if (!item) {
            return null;
        }

        const data = JSON.parse(item);

     
        if (Date.now() > data.expiry) {

            localStorage.removeItem(key);

            return null;
        }

        return data.value;
    }
};


//2

if (!localStorage.getItem("counter")) {
    localStorage.setItem("counter", 0);
}

const countEl = document.getElementById("count");


countEl.innerText =
    localStorage.getItem("counter");


function increment() {

    let value =
        Number(localStorage.getItem("counter"));

    value++;

    localStorage.setItem("counter", value);

    countEl.innerText = value;
}


window.addEventListener("storage", (e) => {

    if (e.key === "counter") {

        countEl.innerText = e.newValue;
    }
});

//3
const cart = {

    key: "shopping_cart",


    getAll() {

        return JSON.parse(
            sessionStorage.getItem(this.key)
        ) || [];
    },


    save(items) {

        sessionStorage.setItem(
            this.key,
            JSON.stringify(items)
        );
    },

    add(product) {

        let items = this.getAll();

        let found = items.find(
            item => item.id === product.id
        );

        if (found) {

            found.qty += 1;

        } else {

            items.push({
                ...product,
                qty: 1
            });
        }

        this.save(items);
    },


    remove(id) {

        let items = this.getAll();

        items = items.filter(
            item => item.id !== id
        );

        this.save(items);
    },

   
    update(id, qty) {

        let items = this.getAll();

        let item = items.find(
            item => item.id === id
        );

        if (item) {
            item.qty = qty;
        }

        this.save(items);
    },


    total() {

        let items = this.getAll();

        return items.reduce((sum, item) => {

            return sum + (item.price * item.qty);

        }, 0);
    }
};


// ----------Strings----------

// ---------paralandrome------

function longestPalindrome(str) {

    let longest = "";

    
    function expand(left, right) {

        while (
            left >= 0 &&
            right < str.length &&
            str[left] === str[right]
        ) {

            let current =
                str.slice(left, right + 1);

            
            if (current.length > longest.length) {
                longest = current;
            }

            left--;
            right++;
        }
    }

    for (let i = 0; i < str.length; i++) {

        
        expand(i, i);

        
        expand(i, i + 1);
    }

    return longest;
}
console.log(longestPalindrome("babad"));
console.log(longestPalindrome("racecar"));
console.log(longestPalindrome("abacaba"));

//2

function render(template, data) {

    let result = template;

  
    let matches = template.match(/{{(.*?)}}/g);

    if (!matches) {
        return template;
    }

    for (let item of matches) {

     
        let key = item
            .replace("{{", "")
            .replace("}}", "")
            .trim();

       
        let value =
            key in data
            ? data[key]
            : `[missing:${key}]`;

       
        result = result.replace(item, value);
    }

    return result;
}
console.log(
    render(
        "Hello {{name}}, {{count}} msgs",
        {
            name: "Arjun",
            count: 5
        }
    )
);
console.log(
    render(
        "Hi {{name}}, age {{age}}",
        {
            name: "Ali"
        }
    )
);

function groupAnagrams(words) {

    let map = {};

    for (let word of words) {

      
        let key =
            word
            .split("")
            .sort()
            .join("");

      
        if (!map[key]) {
            map[key] = [];
        }

       
        map[key].push(word);
    }

  
    return Object.values(map);
}
console.log(
    groupAnagrams([
        "eat",
        "tea",
        "tan",
        "ate",
        "nat",
        "bat"
    ])
);

//3
function groupAnagrams(arr) {

    let map = {};

    for (let word of arr) {

  
        let key = word
            .split("")
            .sort()
            .join("");

      
        if (!map[key]) {
            map[key] = [];
        }

    
        map[key].push(word);
    }

   
    return Object.values(map);
}

console.log(
    groupAnagrams([
        'eat',
        'tea',
        'tan',
        'ate',
        'nat',
        'bat'
    ])
);