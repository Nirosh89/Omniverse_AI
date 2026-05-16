import React, { useEffect, useState } from 'react';
import Sidebar from '../Components/sidebar/sidebar';
import './saved_chat.css';

function SavedChat() {

  const [savedChats, setSavedChats] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedChat, setSelectedChat] = useState(null);

  // =========================
  // LOAD SAVED CHATS
  // =========================
  useEffect(() => {

    const fetchChats = async () => {

      try {

        const token = localStorage.getItem('token');

        if (!token) {
          return;
        }

        const response = await fetch(
          'http://localhost:5000/api/saved-chats',
          {
            method: 'GET',
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (data.success) {
          setSavedChats(data.chats);
        }

      } catch (error) {
        console.log(error);
      }
    };

    fetchChats();

  }, []);

  // =========================
  // DELETE CHAT
  // =========================
  const handleDeleteChat = async (chatId) => {

    try {

      const token = localStorage.getItem('token');

      const response = await fetch(
        `http://localhost:5000/api/saved-chats/${chatId}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (data.success) {

        const updatedChats = savedChats.filter(
          chat => chat.id !== chatId
        );

        setSavedChats(updatedChats);

        if (selectedChat?.id === chatId) {
          setSelectedChat(null);
        }
      }

    } catch (error) {
      console.log(error);
    }
  };

  // =========================
  // LOAD CHAT DETAILS
  // =========================
  const handleLoadChat = (chat) => {
    setSelectedChat(chat);
  };

  // =========================
  // RESTORE CHAT
  // =========================
  const handleRestoreChat = async (chat) => {

    try {

      const token = localStorage.getItem('token');

      const response = await fetch(
        `http://localhost:5000/api/saved-chats/${chat.id}`,
        {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (data.success) {

        localStorage.setItem(
          'restoreChat',
          JSON.stringify(data.chat)
        );

        alert('Chat restored successfully');

      }

    } catch (error) {
      console.log(error);
    }
  };

  // =========================
  // EXPORT CHAT
  // =========================
  const handleExportChat = (chat) => {

    const text = chat.messages
      .map(msg =>
        `${msg.sender === 'user' ? 'You' : 'AI'} : ${msg.text}`
      )
      .join('\n\n');

    const blob = new Blob([text], {
      type: 'text/plain'
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');

    a.href = url;

    a.download = `${chat.title}.txt`;

    a.click();

    URL.revokeObjectURL(url);
  };

  // =========================
  // SEARCH FILTER
  // =========================
  const filteredChats = savedChats.filter(chat =>
    chat.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    chat.preview.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (

    <div className="saved-chat-container">

      <Sidebar />

      <div className="saved-chat-main">

        <div className="saved-chat-header">

          <h1>💾 Saved Chats</h1>

          <div className="search-bar">

            <input
              type="text"
              placeholder="Search chats..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />

          </div>

        </div>

        <div className="saved-chat-content">

          {!selectedChat ? (

            <div className="chats-grid">

              {filteredChats.length === 0 ? (

                <div className="no-chats">

                  <h2>No Saved Chats</h2>

                </div>

              ) : (

                filteredChats.map(chat => (

                  <div
                    className="chat-card"
                    key={chat.id}
                  >

                    <div className="chat-card-header">

                      <span>
                        {getModeIcon(chat.mode)}
                      </span>

                      <span>
                        {chat.mode}
                      </span>

                      <span>
                        {chat.date}
                      </span>

                    </div>

                    <h3>
                      {chat.title}
                    </h3>

                    <p>
                      {chat.preview}
                    </p>

                    <div className="chat-card-footer">

                      <span>
                        💬 {chat.messageCount}
                      </span>

                      <div className="chat-actions">

                        <button
                          onClick={() => handleLoadChat(chat)}
                        >
                          Load
                        </button>

                        <button
                          onClick={() => handleDeleteChat(chat.id)}
                        >
                          Delete
                        </button>

                      </div>

                    </div>

                  </div>

                ))

              )}

            </div>

          ) : (

            <div className="chat-detail">

              <button
                onClick={() => setSelectedChat(null)}
              >
                ← Back
              </button>

              <h2>
                {selectedChat.title}
              </h2>

              <p>
                {selectedChat.preview}
              </p>

              <div className="chat-detail-actions">

                <button
                  onClick={() =>
                    handleRestoreChat(selectedChat)
                  }
                >
                  Restore Chat
                </button>

                <button
                  onClick={() =>
                    handleExportChat(selectedChat)
                  }
                >
                  Export Chat
                </button>

              </div>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

// =========================
// MODE ICONS
// =========================
function getModeIcon(mode) {

  const icons = {
    Explore: '🔍',
    Documentation: '📚',
    Plans: '📋',
    Writer: '✍️',
    Storyteller: '📖',
    Lyricist: '🎵',
    Detective: '🕵️',
    GameMaster: '🎮',
    WorldBuilder: '🌍',
    General: '💬'
  };

  return icons[mode] || '💬';
}

export default SavedChat;