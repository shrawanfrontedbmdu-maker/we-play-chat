import RootLayout from "@/component/layout/Layout";
import Button from "@/extra/Button";
import Table from "@/extra/Table";
import Pagination from "@/extra/Pagination";
import { openDialog, closeDialog } from "@/store/dialogSlice";
import { useDispatch, useSelector } from "react-redux";
import { RootStore } from "@/store/store";
import { useEffect, useState } from "react";
import TrashIcon from "@/assets/images/delete.svg";
import EditIcon from "@/assets/images/edit.svg";
import ToggleSwitch from "@/extra/TogggleSwitch";
import CommonDialog from "@/utils/CommonDialog";
import { getFrames, deleteFrame, updateFrameStatus } from "@/store/frameSlice";
import FrameDialog from "@/component/frame/FrameDialog";
import { baseURL } from "@/utils/config";

const FramePage = () => {
    const dispatch = useDispatch();

    const { dialogue, dialogueType } = useSelector(
        (state: RootStore) => state.dialogue
    );
    const { frames, total, isSkeleton } = useSelector(
        (state: RootStore) => state.frame
    );

    const [rowsPerPage, setRowsPerPage] = useState<number>(10);
    const [page, setPage] = useState<number>(1);
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);
    const [selectedId, setSelectedId] = useState<string | null>(null);

    useEffect(() => {
        dispatch(getFrames({ start: page, limit: rowsPerPage }));
    }, [dispatch, page, rowsPerPage]);

    const handleChangePage = (_event: any, newPage: any) => setPage(newPage);

    const handleChangeRowsPerPage = (event: any) => {
        setRowsPerPage(parseInt(event, 10));
        setPage(1);
    };

    const handleDelete = (id: string) => {
        setSelectedId(id);
        setShowDeleteDialog(true);
    };

    const confirmDelete = () => {
        if (selectedId) {
            dispatch(deleteFrame(selectedId));
            setShowDeleteDialog(false);
        }
    };

    const getFileUrl = (filePath: string) => {
        if (!filePath) return "";
        return filePath.startsWith("http") ? filePath : `${baseURL}${filePath}`;
    };

    const renderPreview = (row: any) => {
        const src = getFileUrl(row.file);
        if (!src) return <span style={{ color: "#9ca3af", fontSize: "12px" }}>No file</span>;
        if (row.type === "mp4") {
            return (
                <video
                    src={src}
                    autoPlay
                    loop
                    muted
                    style={{ width: "70px", height: "50px", objectFit: "cover", borderRadius: "6px", border: "1px solid #e5e7eb" }}
                />
            );
        }
        if (row.type === "svga") {
            return (
                <span
                    style={{
                        display: "inline-flex", alignItems: "center", justifyContent: "center",
                        width: "70px", height: "50px", background: "#ede9fe", borderRadius: "6px",
                        fontSize: "11px", color: "#7c3aed", fontWeight: 600,
                    }}
                >
                    SVGA
                </span>
            );
        }
        // GIF
        return (
            <img
                src={src}
                alt="Frame"
                style={{ width: "70px", height: "50px", objectFit: "cover", borderRadius: "6px", border: "1px solid #e5e7eb" }}
            />
        );
    };

    const frameTable = [
        {
            Header: "No",
            Cell: ({ index }: { index: any }) => (
                <span>{(page - 1) * rowsPerPage + parseInt(index) + 1}</span>
            ),
        },
        {
            Header: "Preview",
            Cell: ({ row }: { row: any }) => renderPreview(row),
        },
        {
            Header: "Type",
            Cell: ({ row }: { row: any }) => (
                <span
                    style={{
                        display: "inline-block",
                        padding: "3px 10px",
                        borderRadius: "12px",
                        fontSize: "12px",
                        fontWeight: 600,
                        background: row.type === "gif" ? "#dcfce7" : row.type === "mp4" ? "#dbeafe" : "#ede9fe",
                        color: row.type === "gif" ? "#166534" : row.type === "mp4" ? "#1e40af" : "#6b21a8",
                        textTransform: "uppercase",
                    }}
                >
                    {row?.type || "-"}
                </span>
            ),
        },
        {
            Header: "Active",
            Cell: ({ row }: { row: any }) => (
                <ToggleSwitch
                    value={row?.isActive}
                    onClick={() => dispatch(updateFrameStatus(row?._id))}
                />
            ),
        },
        {
            Header: "Action",
            Cell: ({ row }: { row: any }) => (
                <div className="d-flex justify-content-center gap-2">
                    <button
                        style={{ backgroundColor: "#CFF3FF", borderRadius: "8px", padding: "8px", border: "none" }}
                        onClick={() => dispatch(openDialog({ type: "frame", data: row }))}
                    >
                        <img src={EditIcon.src} alt="Edit" width={22} height={22} />
                    </button>
                    <button
                        style={{ backgroundColor: "#FFE7E7", borderRadius: "8px", padding: "8px", border: "none" }}
                        onClick={() => handleDelete(row?._id)}
                    >
                        <img src={TrashIcon.src} alt="Delete" width={22} height={22} />
                    </button>
                </div>
            ),
        },
    ];

    return (
        <>
            {dialogue && dialogueType === "frame" && <FrameDialog />}

            <CommonDialog
                open={showDeleteDialog}
                onCancel={() => setShowDeleteDialog(false)}
                onConfirm={confirmDelete}
                text={"Delete"}
            />

            <div className="row mb-3">
                <div className="col-12 d-flex justify-content-between align-items-center">
                    <div className="dashboardHeader primeHeader p-0">
                        <h4 style={{ margin: 0, fontWeight: 600 }}>Frames</h4>
                    </div>
                    <Button
                        className="text-white submitButton"
                        text="+ Add Frame"
                        type="button"
                        onClick={() => dispatch(openDialog({ type: "frame" }))}
                    />
                </div>
            </div>

            <div>
                <Table
                    data={frames}
                    mapData={frameTable}
                    PerPage={rowsPerPage}
                    Page={page}
                    type={"server"}
                />
                <Pagination
                    type={"server"}
                    serverPage={page}
                    setServerPage={setPage}
                    serverPerPage={rowsPerPage}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                    totalData={total}
                />
            </div>
        </>
    );
};

FramePage.getLayout = function getLayout(page: React.ReactNode) {
    return <RootLayout>{page}</RootLayout>;
};

export default FramePage;
