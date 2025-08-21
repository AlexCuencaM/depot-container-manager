import { useNavigate } from 'react-router-dom';
import type { IAuthState } from './interfaces/IAuthState';
import type { UserLogin } from '../data/Entities/UserLogin';
import { useAuthContext } from '../state/Hooks/useAuthContext';
import type { ILoginRepository } from '../data/Interfaces/ILoginRepository';
import { StorageInstance } from '../data/domain/StorageInstance';
import { TestLoginRepository } from '../data/Repositories/TestLoginRepository';
const repo:ILoginRepository = TestLoginRepository; 
const {SaveData, RemoveData} = StorageInstance;
type AuthStateProps = {
    loginAsync(user: UserLogin): Promise<void>;
    logout(): void;
} & IAuthState;

export const useAuth = () => {
  const {userState, setUserState} = useAuthContext();
  const navigate = useNavigate();
  return {
    async loginAsync(newUser: UserLogin){
        try{
            const handle = await repo.loginAsync(newUser);
            setUserState(handle);
            SaveData(handle, "user-inventory-app");
        }
        catch(e: any){
            console.error(e)
            throw e;
        }
    },
    logout(){
        RemoveData('user-inventory-app');
        setUserState({
            Name: "",
            Role: "",
            Token: "",
            IsLogged: false
        });
        navigate("/");
    },
    IsUserLogged() {
        return userState.IsLogged;
    },
  } as AuthStateProps;
}
