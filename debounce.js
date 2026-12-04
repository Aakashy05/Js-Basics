function debounce(fn, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}

function search(query) {
  console.log("API call:", query);
}

const debouncedSearch = debounce(search, 5000);

debouncedSearch("R");
debouncedSearch("Re");
debouncedSearch("Rea");
debouncedSearch("Reac");
debouncedSearch("React");
