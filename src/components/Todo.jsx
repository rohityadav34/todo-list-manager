import { useEffect, useState } from "react";
import { FaEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";

const Todo = () => {

  // Get Todo From LocalStorage
  const getTodo = () => {
    const output = localStorage.getItem("todoList");

    if (output) {
      return JSON.parse(output);
    }

    return [];
  };

  // States
  const [todo, setTodo] = useState(getTodo());
  const [input, setInput] = useState("");
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);

  // Save Todo In LocalStorage
  useEffect(() => {
    localStorage.setItem("todoList", JSON.stringify(todo));
  }, [todo]);

  // Add Todo
  const addTodo = () => {

    if (input.trim() === "") return;

    // Update Mode
    if (isEdit) {

      const updateTodo = todo.map((item) => {
        return item.id === editId
          ? { ...item, text: input }
          : item;
      });

      setTodo(updateTodo);
      setIsEdit(false);
      setEditId(null);
      setInput("");

      return;
    }

    // Add Mode
    const data = {
      id: Date.now(),
      text: input,
    };

    setTodo([...todo, data]);
    setInput("");
  };

  // Enter Key Press
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      addTodo();
    }
  };

  // Delete One Todo
  const deleteOne = (id) => {

    const update = todo.filter((item) => {
      return item.id !== id;
    });

    setTodo(update);
  };

  // Edit Todo
  const editItem = (id) => {

    const selectItem = todo.find((item) => item.id === id);

    setInput(selectItem.text);
    setIsEdit(true);
    setEditId(id);
  };

  return (
    <>
      <div className="min-h-screen bg-black flex justify-center">

        <div className="w-full md:w-4/5 lg:w-1/2 bg-gradient-to-br from-blue-500 to-indigo-600 p-6">

          <div className="bg-[#232a45] min-h-[94vh] rounded-2xl flex flex-col items-center gap-6 pt-6">

            <h1 className="text-white text-4xl underline font-semibold">
              Todo List
            </h1>

            {/* Todo List */}
            <ul className="w-full grid gap-5 justify-items-center px-4">

              {
                todo.map((item) => {

                  return (
                    <li
                      className="flex items-center gap-5 w-4/5"
                      key={item.id}
                    >

                      <div className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-500 text-white text-xl p-4 rounded-lg">
                        {item.text}
                      </div>

                      <div className="flex gap-5 text-white text-2xl">

                        <span className="hover:text-yellow-400 cursor-pointer">
                          <FaEdit onClick={() => editItem(item.id)} />
                        </span>

                        <span className="hover:text-red-500 cursor-pointer">
                          <MdDeleteForever
                            onClick={() => deleteOne(item.id)}
                          />
                        </span>

                      </div>
                    </li>
                  );
                })
              }

            </ul>

            {/* Input Box */}
            <div className="mt-8 w-3/4 bg-gradient-to-r from-indigo-600 to-purple-500 flex items-center p-1 rounded-lg">

              <input
                type="text"
                placeholder="Enter your item..."
                className="flex-1 p-4 bg-[#232a45] text-white text-lg outline-none rounded-l-lg placeholder:text-gray-400"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
              />

              {
                isEdit ? (

                  <button
                    className="w-16 text-white text-lg font-semibold hover:bg-white hover:text-indigo-600 transition-all duration-300 rounded-r-lg py-4"
                    onClick={addTodo}
                  >
                    Edit
                  </button>

                ) : (

                  <button
                    className="w-16 text-white text-lg font-semibold hover:bg-white hover:text-indigo-600 transition-all duration-300 rounded-r-lg py-4"
                    onClick={addTodo}
                  >
                    Add
                  </button>

                )
              }

            </div>

            {/* Delete All */}
            <div className="pb-20">

              <button
                className="px-10 py-3 bg-white text-[#232a45] rounded-lg font-bold hover:scale-105 transition"
                onClick={() => setTodo([])}
              >
                Delete List
              </button>

            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default Todo;