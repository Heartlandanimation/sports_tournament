import React from 'react';

const CreateTeamView = () => {
    return (
        <div>
            <h1>Create Team</h1>
            <form>
                <div>
                    <label htmlFor="teamName">Team Name:</label>
                    <input type="text" id="teamName" name="teamName" required />
                </div>
                <div>
                    <label htmlFor="teamMembers">Team Members:</label>
                    <input type="text" id="teamMembers" name="teamMembers" required />
                </div>
                <button type="submit">Create Team</button>
            </form>
        </div>
    );
};

export default CreateTeamView;