import { parseISO, formatDistanceToNow } from "date-fns";

const Time = ({ timeStamp }) => {
  let timeAgo: string = "";
  if (timeStamp) {
    let date = parseISO(timeStamp);
    const timePeriod = formatDistanceToNow(date);
    timeAgo = `${timePeriod} Ago`;
  }

  return (
    <span>
      <i>{timeAgo}</i>
    </span>
  );
};

export default Time;
