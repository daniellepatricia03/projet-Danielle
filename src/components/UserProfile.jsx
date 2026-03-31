import styles from './UserProfile.module.css'
function UserProfile({ firstName, lastName, country }) {
  
    
  
  return (
    <>
      <div className={styles.card}>
        <h2>First name: {firstName}</h2>
        <h2>Last name: {lastName}</h2>
        <h2>Country: {country}</h2>
      </div>
    </>
  );
}


export default UserProfile;