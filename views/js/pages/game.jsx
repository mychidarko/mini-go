import { Link, Head } from '@inertiajs/react';
import Town from './town';

const Hello = ({ auth }) => {
    return (
        <>
            <Head title="Mini Go Game" />
            <div>
                <Town width={1920} height={1080} />
            </div>
        </>
    );
};

export default Hello;
