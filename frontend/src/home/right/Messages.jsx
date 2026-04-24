import React, { useRef, useEffect } from "react";
import Message from "./Message";
import useGetMessage from "../../context/useGetMessage.js";
import Loading from "../../components/Loading.jsx";
import useGetSocketMessage from "../../context/useGetSocketMessage.jsx"

const Messages = () => {
  const { messages, loading } = useGetMessage();
  useGetSocketMessage(); // this function will listen incoming messages in realtime

  console.log(messages);

  const lastMessageRef = useRef();
  useEffect(() => {
    setTimeout(() => {
      if (lastMessageRef.current) {
        lastMessageRef.current.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  }, [messages]);

  return (
    <>
      {loading ? (
        <Loading></Loading>
      ) : (
        messages.length > 0 &&
        messages.map((message) => {
          return (
            <div key={message._id} ref={lastMessageRef}>
              <Message message={message} />
            </div>
          );
        })
      )}

      {/* before this give chat user a height or error will come */}
      <div className="" style={{ minHeight: "calc(88vh - 10vh)" }}>
        {!loading && messages.length === 0 && (
          <div>
            <p className="text-center font-sans mt-[20%]">Say! Hi</p>
          </div>
        )}
      </div>
    </>
  );
};

export default Messages;
