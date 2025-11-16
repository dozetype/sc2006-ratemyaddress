import { useRef, useState, useEffect } from 'react';
import { logout } from '../utils/auth_helper';

const DEFAULT_AVATAR = "https://www.gravatar.com/avatar/?d=mp&f=y";

const ProfilePageScreen = () => {
    // Use states
    const [avatar, setAvatar] = useState(DEFAULT_AVATAR);
    const [userName, setUserName] = useState('');
    const [email, setEmail] = useState('');
    const [password] = useState('******');
    const fileInputRef = useRef(null);

    const [showNameBox, setShowNameBox] = useState(false);
    const [newName, setNewName] = useState('');
    const [nameError, setNameError] = useState('');
    
    const [showEmailBox, setShowEmailBox] = useState(false);
    const [newEmail, setNewEmail] = useState('');
    const [pwdInput, setPwdInput] = useState('');
    const [emailError, setEmailError] = useState('');
    const [emailVerified, setEmailVerified] = useState(false);

    const [showPasswordBox, setShowPasswordBox] = useState(false);
    const [oldPwdInput, setOldPwdInput] = useState('');
    const [newPwdInput, setNewPwdInput] = useState('');
    const [pwdError, setPwdError] = useState('');
    const [pwdVerified, setPwdVerified] = useState(false);

    const [successMsg, setSuccessMsg] = useState('');

    useEffect(() => {

        const loggedUser = localStorage.getItem("loggedUser");
        if (loggedUser) {
            const userObj = JSON.parse(loggedUser);
            setEmail(userObj.email); // Set email from login response
            setUserName(userObj.name); // Set name from login response
        }
    }, []);

    // Effect for logging out
    const handleLogout = () => {
        logout(); // Use the helper function
        window.location.href = "/login";
    };

    // Effect for changing name
    const handleChangeName = async (e) => {
        e.preventDefault();
        setNameError('');
        if (!newName || newName === userName) {
            setNameError("Name is invalid or unchanged.");
            return;
        }
        const loggedUser = localStorage.getItem("loggedUser");
        if (loggedUser) {
            const userObj = JSON.parse(loggedUser);
            try {
                const res = await fetch(`/api/users/${userObj.id}/name`, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ name: newName }),
                });
                const data = await res.json();
                if (res.ok) {
                    setUserName(data.name);
                    userObj.name = data.name;
                    localStorage.setItem("loggedUser", JSON.stringify(userObj));
                    setShowNameBox(false);
                    setNewName('');
                    setNameError('');
                    showSuccess("Name changed successfully.");
                } else {
                    setNameError(data.error || "Name change failed.");
                }
            } catch (err) {
                setNameError("Network error.");
            }
        }
    };

    // Effect for verifying password to changing email
    const handleVerifyEmailPassword = async (e) => {
        e.preventDefault();
        setEmailError('');
        if (!pwdInput) {
            setEmailError("Please enter your current password.");
            return;
        }
        const loggedUser = localStorage.getItem("loggedUser");
        if (loggedUser) {
            const userObj = JSON.parse(loggedUser);
            try {
                const verifyRes = await fetch(`/api/users/${userObj.id}/verify-password`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ password: pwdInput }),
                });
                const verifyData = await verifyRes.json();
                if (!verifyRes.ok || !verifyData.match) {
                    setEmailError("Incorrect password.");
                    setEmailVerified(false);
                } else {
                    setEmailVerified(true);
                    setEmailError('');
                }
            } catch (err) {
                setEmailError("Network error.");
                setEmailVerified(false);
            }
        }
    };

    // Effect for changing email after verification
    const handleChangeEmail = async (e) => {
        e.preventDefault();
        setEmailError('');
        if (!newEmail || newEmail === email) {
            setEmailError("Email is invalid or unchanged.");
            return;
        }
        const loggedUser = localStorage.getItem("loggedUser");
        if (loggedUser) {
            const userObj = JSON.parse(loggedUser);
            try {
                const res = await fetch(`/api/users/${userObj.id}/email`, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email: newEmail, password: pwdInput }),
                });
                const data = await res.json();
                if (res.ok) {
                    setEmail(data.email);
                    userObj.email = data.email;
                    localStorage.setItem("loggedUser", JSON.stringify(userObj));
                    setShowEmailBox(false);
                    setNewEmail('');
                    setPwdInput('');
                    setEmailVerified(false);
                    setEmailError('');
                    showSuccess("Email changed successfully.");
                } else {
                    setEmailError(data.error || "Email change failed.");
                }
            } catch (err) {
                setEmailError("Network error.");
            }
        }
    };

    // Effect for verifying current password to change password
    const handleVerifyCurrentPassword = async (e) => {
        e.preventDefault();
        setPwdError('');
        if (!oldPwdInput) {
            setPwdError("Please enter your current password.");
            return;
        }
        const loggedUser = localStorage.getItem("loggedUser");
        if (loggedUser) {
            const userObj = JSON.parse(loggedUser);
            try {
                const verifyRes = await fetch(`/api/users/${userObj.id}/verify-password`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ password: oldPwdInput }),
                });
                const verifyData = await verifyRes.json();
                if (!verifyRes.ok || !verifyData.match) {
                    setPwdError("Incorrect password.");
                    setPwdVerified(false);
                } else {
                    setPwdVerified(true);
                    setPwdError('');
                }
            } catch (err) {
                setPwdError("Network error.");
                setPwdVerified(false);
            }
        }
    };

    //Effect for changing password after verification
    const handleChangePassword = async (e) => {
        e.preventDefault();
        setPwdError('');
        if (!newPwdInput || newPwdInput.length < 6) {
            setPwdError("New password must be at least 6 characters.");
            return;
        }
        const loggedUser = localStorage.getItem("loggedUser");
        if (loggedUser) {
            const userObj = JSON.parse(loggedUser);
            try {
                const res = await fetch(`/api/users/${userObj.id}/password`, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ oldPassword: oldPwdInput, newPassword: newPwdInput }),
                });
                const data = await res.json();
                if (res.ok) {
                    setShowPasswordBox(false);
                    setOldPwdInput('');
                    setNewPwdInput('');
                    setPwdVerified(false);
                    setPwdError('');
                    showSuccess("Password changed successfully.");
                } else {
                    setPwdError(data.error || "Password change failed.");
                }
            } catch (err) {
                setPwdError("Network error.");
            }
        }
    };

    // Success message
    const showSuccess = (msg) => {
        setSuccessMsg(msg);
        setTimeout(() => setSuccessMsg(''), 5000);
    };
    
    return (
        <div className="flex flex-col items-center mt-8">
            <h1 className="text-3xl font-bold mb-4">Profile</h1>

            {/* Profile infomation */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6 min-w-[250px] w-auto max-w-full">

                {/* Name box */}
                <h2 className="text-gray-500 text-sm mb-1">Name: </h2>
                <div className="flex items-center justify-between mb-4 px-2">
                    <div className="text-lg font-semibold mr-8">{userName}</div>
                    <button
                        className="mr-2 px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-xs hover:cursor-pointer"
                        style={{ minWidth: "60px" }}
                        onClick={() => {
                            setShowNameBox(true);
                            setShowEmailBox(false);
                            setShowPasswordBox(false);
                        }}
                    >
                        Change
                    </button>
                </div>

                {/* Change name box */}
                {showNameBox && (
                    <form
                        className="bg-gray-100 p-4 rounded shadow mb-4 flex flex-col gap-2"
                        onSubmit={handleChangeName}
                    >
                        <label className="text-sm mb-1">New name:</label>
                        <input
                            type="text"
                            className="border rounded px-2 py-1"
                            value={newName}
                            onChange={e => {
                                setNewName(e.target.value);
                                setNameError('');
                            }}
                            autoFocus
                        />
                        {nameError && (
                            <span className="text-red-500 text-sm">{nameError}</span>
                        )}
                        <div className="flex gap-2 mt-2">
                            <button type="submit" className="text-xs px-3 py-1 bg-blue-500 text-white rounded hover:cursor-pointer">Save</button>
                            <button type="button" className="text-xs px-3 py-1 bg-gray-300 rounded hover:cursor-pointer" onClick={() => { setShowNameBox(false); setNewName(''); }}>Cancel</button>
                        </div>
                    </form>
                )}

                {/* Email box */}
                <h2 className="text-gray-500 text-sm mb-1">Email: </h2>
                <div className="flex items-center justify-between mb-4 px-2">
                    <div className="text-lg font-semibold mr-8">{email}</div>
                    <button
                        className="mr-2 px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-xs hover:cursor-pointer"
                        style={{ minWidth: "60px" }}
                        onClick={() => {
                        setShowEmailBox(true);
                        setShowNameBox(false);
                        setShowPasswordBox(false);
                        setEmailVerified(false);
                        setNewEmail('');
                        setPwdInput('');
                        setEmailError('');
                    }}
                    >
                        Change
                    </button>
                </div>

                {/* Change email box */}
                {showEmailBox && (
                <form
                    className="bg-gray-100 p-4 rounded shadow mb-4 flex flex-col gap-2"
                    onSubmit={emailVerified ? handleChangeEmail : handleVerifyEmailPassword}
                >
                    {!emailVerified && (
                        <>
                            <label className="text-sm mb-1">Enter password:</label>
                            <input
                                type="password"
                                className="border rounded px-2 py-1"
                                value={pwdInput}
                                onChange={e => {
                                    setPwdInput(e.target.value);
                                    setEmailError('');
                                }}
                                autoFocus
                            />
                            {emailError && (
                                <span className="text-red-500 text-sm">{emailError}</span>
                            )}
                            <div className="flex gap-2 mt-2">
                                <button type="submit" className="text-xs px-3 py-1 bg-blue-500 text-white rounded hover:cursor-pointer">Verify</button>
                                <button type="button" className="text-xs px-3 py-1 bg-gray-300 rounded hover:cursor-pointer" onClick={() => { setShowEmailBox(false); setNewEmail(''); setPwdInput(''); setEmailError(''); setEmailVerified(false); }}>Cancel</button>
                            </div>
                        </>
                    )}
                    {emailVerified && (
                        <>
                            <label className="text-sm mb-1 mt-2">New email:</label>
                            <input
                                type="email"
                                className="border rounded px-2 py-1"
                                value={newEmail}
                                onChange={e => {
                                    setNewEmail(e.target.value);
                                    setEmailError('');
                                }}
                                autoFocus
                            />
                            {emailError && (
                                <span className="text-red-500 text-sm">{emailError}</span>
                            )}
                            <div className="flex gap-2 mt-2">
                                <button type="submit" className="text-xs px-3 py-1 bg-blue-500 text-white rounded hover:cursor-pointer">Save</button>
                                <button type="button" className="text-xs px-3 py-1 bg-gray-300 rounded hover:cursor-pointer" onClick={() => { setShowEmailBox(false); setNewEmail(''); setPwdInput(''); setEmailError(''); setEmailVerified(false); }}>Cancel</button>
                            </div>
                        </>
                    )}
                </form>
            )}

                {/* Password box */}
                <h2 className="text-gray-500 text-sm mb-1">Password: </h2>
                <div className="flex items-center justify-between mb-4 px-2">
                    <div className="text-lg font-semibold mr-8">{password}</div>
                    <button
                        className="mr-2 px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-xs hover:cursor-pointer"
                        style={{ minWidth: "60px" }}
                        onClick={() => {
                            setShowPasswordBox(true);
                            setShowNameBox(false);
                            setShowEmailBox(false);
                            setPwdVerified(false);
                            setOldPwdInput('');
                            setNewPwdInput('');
                            setPwdError('');
                        }}
                    >
                        Change
                    </button>
                </div>

                {/* Change password box */}
                {showPasswordBox && (
                    <form
                        className="bg-gray-100 p-4 rounded shadow mb-4 flex flex-col gap-2"
                        onSubmit={pwdVerified ? handleChangePassword : handleVerifyCurrentPassword}
                    >
                        {!pwdVerified && (
                            <>
                                <label className="text-sm mb-1">Enter current password:</label>
                                <input
                                    type="password"
                                    className="border rounded px-2 py-1"
                                    value={oldPwdInput}
                                    onChange={e => {
                                        setOldPwdInput(e.target.value);
                                        setPwdError('');
                                    }}
                                    autoFocus
                                />
                                {pwdError && (
                                    <span className="text-red-500 text-sm">{pwdError}</span>
                                )}
                                <div className="flex gap-2 mt-2">
                                    <button type="submit" className="text-xs px-3 py-1 bg-blue-500 text-white rounded hover:cursor-pointer">Verify</button>
                                    <button type="button" className="text-xs px-3 py-1 bg-gray-300 rounded hover:cursor-pointer" onClick={() => { setShowPasswordBox(false); setOldPwdInput(''); setNewPwdInput(''); setPwdError(''); setPwdVerified(false); }}>Cancel</button>
                                </div>
                            </>
                        )}
                        {pwdVerified && (
                            <>
                                <label className="text-sm mb-1 mt-2">New password:</label>
                                <input
                                    type="password"
                                    className="border rounded px-2 py-1"
                                    value={newPwdInput}
                                    onChange={e => {
                                        setNewPwdInput(e.target.value);
                                        setPwdError('');
                                    }}
                                    autoFocus
                                />
                                {pwdError && (
                                    <span className="text-red-500 text-sm">{pwdError}</span>
                                )}
                                <div className="flex gap-2 mt-2">
                                    <button type="submit" className="text-xs px-3 py-1 bg-blue-500 text-white rounded hover:cursor-pointer">Save</button>
                                    <button type="button" className="text-xs px-3 py-1 bg-gray-300 rounded hover:cursor-pointer" onClick={() => { setShowPasswordBox(false); setOldPwdInput(''); setNewPwdInput(''); setPwdError(''); setPwdVerified(false); }}>Cancel</button>
                                </div>
                            </>
                        )}
                    </form>
                )}

            </div>

            {/* Success message box */}
            <div style={{ minHeight: "24px" }} className="flex items-center justify-center mb-2">
                {["Name changed successfully.", "Email changed successfully.", "Password changed successfully."].includes(successMsg) && (
                    <span className="text-green-600 text-sm">{successMsg}</span>
                )}
            </div>

            <div>
                <br></br>
            </div>

            {/* Logout button */}
            <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 cursor-pointer"
            >
                Logout
            </button>

            <div>
                <br></br>
            </div>
        </div>
    );
};

export default ProfilePageScreen;