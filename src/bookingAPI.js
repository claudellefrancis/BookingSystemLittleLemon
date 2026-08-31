export const initializeTimes = () => {
  const today = new Date();

  if (typeof window.fetchAPI === "function") {
    return window.fetchAPI(today);
  }

  return ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];
};

export const updateTimes = (state, action) => {
  switch (action.type) {
    case "UPDATE_TIMES":
      if(typeof window.fetchAPI === "function"){
        return window.fetchAPI(new Date(action.date));
      }
      return state;

    default:
      return state;
  }
};