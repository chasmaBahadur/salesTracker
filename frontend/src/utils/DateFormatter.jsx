const DateFormatter = (date) => {
  return new Date(date).toLocaleDateString("en-AU");
};

export default DateFormatter;
