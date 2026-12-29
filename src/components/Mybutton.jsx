export default function Mybutton({ content, onClick, type = "button" }) {
    return (
         <div className="flex gap-6">
            <button
                 type={type}
                 onClick={onClick}
                 className="text-white px-5 py-2 sm:px-6 sm:py-3 bg-accent hover:bg-accent rounded-lg transition"
            >
              {content}
            </button>
  </div>
    )
}
 
